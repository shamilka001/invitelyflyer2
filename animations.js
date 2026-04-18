class ScrollAnimator {
  constructor(options = {}) {
    this.options = {
      threshold: options.threshold ?? 0.2,
      once: options.once ?? false, // 👈 default false now
    };

    this.init();
  }

  init() {
    this.elements = document.querySelectorAll(".animate");

    this.observer = new IntersectionObserver(
      this.handleIntersect.bind(this),
      {
        threshold: this.options.threshold,
      }
    );

    this.elements.forEach(el => {
      this.prepareElement(el);
      this.observer.observe(el);
    });
  }

  prepareElement(el) {
    if (el.dataset.delay) {
      el.style.setProperty("--delay", el.dataset.delay + "s");
    }

    if (el.dataset.duration) {
      el.style.setProperty("--duration", el.dataset.duration + "s");
    }

    if (el.dataset.ease) {
      el.style.setProperty("--ease", el.dataset.ease);
    }
  }

  handleIntersect(entries) {
    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        if (this.options.once) {
          this.observer.unobserve(entry.target);
        }

      } else {
        if (!this.options.once) {
          entry.target.classList.remove("show"); // 👈 this makes it repeat
        }
      }

    });
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  new ScrollAnimator({
    threshold: 0.3,
    once: false // 👈 THIS enables repeat
  });
});