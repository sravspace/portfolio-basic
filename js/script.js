(function () {
  "use strict";

  const GITHUB_USERNAME = "sravspace";
  const FEATURED_REPOSITORY = "";

  const ThemeController = {
    storageKey: "portfolioTheme",

    init() {
      const savedTheme = localStorage.getItem(this.storageKey);
      const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
      const theme = savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : preferredTheme;

      this.apply(theme);
      $("#themeToggle").on("click", () => {
        const nextTheme = $("html").attr("data-theme") === "dark" ? "light" : "dark";
        this.apply(nextTheme);
        localStorage.setItem(this.storageKey, nextTheme);
      });
    },

    apply(theme) {
      const isDark = theme === "dark";

      $("html").attr("data-theme", theme);
      $("#themeToggle")
        .attr("aria-pressed", String(!isDark))
        .attr("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      $(".theme-toggle-icon").text(isDark ? "\u2600" : "\u263D");
      $(".theme-toggle-text").text(isDark ? "Light" : "Dark");
    }
  };

  const NavigationController = {
    init() {
      $('a[href^="#"]').on("click", function (event) {
        const targetSelector = $(this).attr("href");

        if (!targetSelector || targetSelector === "#") {
          return;
        }

        const $target = $(targetSelector);
        if (!$target.length) {
          return;
        }

        event.preventDefault();
        $("html, body").animate(
          { scrollTop: $target.offset().top - 64 },
          500
        );

        const $navigation = $("#primaryNavigation");
        if ($navigation.hasClass("show")) {
          bootstrap.Collapse.getOrCreateInstance($navigation[0]).hide();
        }
      });

      $(window).on("scroll", this.updateBackToTopVisibility);
      $("#backToTop").on("click", () => {
        $("html, body").animate({ scrollTop: 0 }, 500);
      });
      this.updateBackToTopVisibility();
    },

    updateBackToTopVisibility() {
      $("#backToTop").toggleClass("is-visible", $(window).scrollTop() > 300);
    }
  };

  const ContactFormValidator = {
    minimumMessageLength: 20,

    init() {
      $("#contactForm").on("submit", (event) => {
        event.preventDefault();
        if (this.validate()) {
          this.submit();
        }
      });

      $("#contactForm input, #contactForm textarea").on("input", (event) => {
        $(event.currentTarget).removeClass("is-invalid");
        $(event.currentTarget).next(".invalid-feedback").text("");
      });

      $("#contactForm").on("input", () => {
        $("#formSuccess").prop("hidden", true);
      });
    },

    setFieldError(fieldId, errorId, message) {
      const $field = $("#" + fieldId);
      const $error = $("#" + errorId);

      $field.addClass("is-invalid");
      $error.text(message);
    },

    clearErrors() {
      $("#contactForm .form-control").removeClass("is-invalid");
      $("#contactForm .invalid-feedback").text("");
      this.clearStatus();
    },

    setStatus(message, state) {
      $("#formSuccess")
        .removeClass("alert-info alert-success alert-danger")
        .addClass("alert-" + state)
        .text(message)
        .prop("hidden", false);
    },

    clearStatus() {
      $("#formSuccess")
        .removeClass("alert-info alert-success alert-danger")
        .text("")
        .prop("hidden", true);
    },

    submit() {
      const fullName = $.trim($("#fullName").val());
      const email = $.trim($("#emailAddress").val());
      const subject = $.trim($("#subject").val());
      const message = $.trim($("#message").val());
      const body = [
        "Name: " + fullName,
        "Email: " + email,
        "",
        "Message:",
        message
      ].join("\n");
      const mailtoUrl =
        "mailto:saisravani2306@gmail.com?subject=" +
        encodeURIComponent("Contact Form: " + subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = mailtoUrl;
      this.setStatus(
        "Your email application should open with the message filled in. Please review it and press Send to send your message.",
        "info"
      );
    },

    validate() {
      this.clearErrors();

      const fullName = $.trim($("#fullName").val());
      const email = $.trim($("#emailAddress").val());
      const subject = $.trim($("#subject").val());
      const message = $.trim($("#message").val());
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let isValid = true;

      if (!fullName) {
        this.setFieldError(
          "fullName",
          "fullNameError",
          "Please enter your full name."
        );
        isValid = false;
      }

      if (!email) {
        this.setFieldError(
          "emailAddress",
          "emailAddressError",
          "Please enter your email address."
        );
        isValid = false;
      } else if (!emailPattern.test(email)) {
        this.setFieldError(
          "emailAddress",
          "emailAddressError",
          "Please enter a valid email address."
        );
        isValid = false;
      }

      if (!subject) {
        this.setFieldError(
          "subject",
          "subjectError",
          "Please enter a subject."
        );
        isValid = false;
      }

      if (!message) {
        this.setFieldError(
          "message",
          "messageError",
          "Please enter a message."
        );
        isValid = false;
      } else if (message.length < this.minimumMessageLength) {
        this.setFieldError(
          "message",
          "messageError",
          "Please enter at least " +
            this.minimumMessageLength +
            " characters."
        );
        isValid = false;
      }

      if (!isValid) {
        $("#contactForm .is-invalid").first().trigger("focus");
      }

      return isValid;
    }
  };

  const GitHubRepositoryController = {
    init() {
      const repositoryName = FEATURED_REPOSITORY.trim();

      if (!repositoryName) {
        this.setStatus("No featured repository configured.", "neutral");
        return;
      }

      this.loadRepository(GITHUB_USERNAME, repositoryName);
    },

    setStatus(message, state) {
      const $status = $("#githubProjectsStatus");
      $status
        .text(message)
        .removeClass("is-error is-success");

      if (state === "error") {
        $status.addClass("is-error");
      } else if (state === "success") {
        $status.addClass("is-success");
      }
    },

    loadRepository(username, repositoryName) {
      this.setStatus("Loading featured repository...", "neutral");

      fetch(
        "https://api.github.com/repos/" +
          encodeURIComponent(username) +
          "/" +
          encodeURIComponent(repositoryName),
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      )
        .then((response) => {
          if (!response.ok) {
            if (response.status === 403) {
              throw new Error("RATE_LIMIT");
            }
            if (response.status === 404) {
              throw new Error("REPOSITORY_NOT_FOUND");
            }
            throw new Error("REQUEST_FAILED");
          }
          return response.json();
        })
        .then((repository) => {
          this.renderRepository(repository);
          this.setStatus("Featured repository loaded.", "success");
        })
        .catch((error) => {
          if (error.message === "RATE_LIMIT") {
            this.setStatus(
              "GitHub API rate limit reached. Please try again later.",
              "error"
            );
          } else if (error.message === "REPOSITORY_NOT_FOUND") {
            this.setStatus(
              "The configured featured repository was not found or is not public.",
              "error"
            );
          } else {
            this.setStatus(
              "Repositories could not be loaded because GitHub is unavailable.",
              "error"
            );
          }
        });
    },

    renderRepository(repository) {
      const $list = $("#githubProjectsList");
      $list.empty();

      const description =
        repository.description ||
        "No description has been provided for this repository.";
      const repositoryName = this.escapeHtml(repository.name);
      const repositoryDescription = this.escapeHtml(description);
      const repositoryUrl = this.escapeHtml(repository.html_url);

      const $column = $("<div>", {
        class: "col-md-6 col-xl-4"
      });
      const $card = $(`
          <article class="content-card github-repository-card h-100">
            <h3>${repositoryName}</h3>
            <p>${repositoryDescription}</p>
            <div class="project-actions">
              <a class="project-link" href="${repositoryUrl}" target="_blank"
                rel="noopener noreferrer">View Repository</a>
            </div>
          </article>
      `);

      $column.append($card);
      $list.append($column);
    },

    escapeHtml(value) {
      return $("<div>").text(value).html();
    }
  };

  $(function () {
    ThemeController.init();
    NavigationController.init();
    ContactFormValidator.init();
    GitHubRepositoryController.init();
    $("#currentYear").text(new Date().getFullYear());
  });
})();
