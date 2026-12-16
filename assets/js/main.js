(() => {
  "use strict";

  /* ======================================================
       HELPERS
    ====================================================== */

  const qs = (selector, parent = document) => parent.querySelector(selector);

  const qsa = (selector, parent = document) =>
    parent.querySelectorAll(selector);

  /* ======================================================
       SWIPER
    ====================================================== */

  function initSwiper() {
    new Swiper(".main-swiper", {
      spaceBetween: 10,
      navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
      },
      pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 1000,
    });
  }

  /* ======================================================
       MUSIC
    ====================================================== */

  function initMusic() {
    const audio = qs("#audio");
    const icon = qs("#iconSvg");
    const btn = qs("#player-btn");
    const label = qs("#musicLabel");

    if (!audio || !icon || !btn || !label) return;

    let isOpen = true;

    const syncLabel = () => {
      if (isOpen) {
        gsap.to(label, {
          x: 0,
          duration: 0.8,
          ease: "power2.inOut",
          pointerEvents: "auto",
        });
        return;
      }

      gsap.to(label, {
        x: 200,
        duration: 0.8,
        ease: "power2.inOut",
        pointerEvents: "none",
      });
    };

    const setMusicState = (shouldPlay) => {
      const playing = Boolean(shouldPlay);
      isOpen = !playing;
      icon.classList.toggle("spin", playing);
      syncLabel();
    };

    const togglePlayback = () => {
      if (!audio.src) return;

      if (audio.paused) {
        audio.play().catch(() => { });
        setMusicState(true);
        return;
      }

      audio.pause();
      setMusicState(false);
    };

    btn.addEventListener("click", togglePlayback);

    audio.addEventListener("play", () => setMusicState(true));
    audio.addEventListener("pause", () => setMusicState(false));

    setMusicState(!audio.paused);
  }

  async function loadGuest() {
    const urlParams = new URLSearchParams(window.location.search);
    const inviteCode = urlParams.get("invite");
    if (!inviteCode)
      return;

    const response = await fetch(
      'https://opensheet.elk.sh/1wsd98a0CaDPlSIFLMPXab0oKKWiq4l8r0y6sJCWzhf8/T%C3%AAn%20kh%C3%A1ch%20m%E1%BB%9Di%20'
    );

    const data = await response.json();
    console.log('--- DATA ---', data);
    // Tìm khách mời
    const guest = data.find(
      row =>
        row.slug &&
        row.slug.trim() === inviteCode
    );

    // Đổ tên vào giao diện
    if (guest) {
      document.querySelector('.guest-name').textContent =
        guest.name;
    } else {
      document.querySelector('.guest-name').textContent =
        'Quý Khách';
    }
  }

  /* ======================================================
       DRESSCODE ANIMATION
    ====================================================== */

  function initDresscodeAnimation() {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".palette",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(".swatch1", { x: -100, opacity: 0, duration: 0.8 })
      .from(".swatch2", { x: -100, opacity: 0, duration: 0.8 }, "-=0.4")
      .from(".swatch3", { x: -100, opacity: 0, duration: 0.8 }, "-=0.4")
      .from(".swatch4", { x: -100, opacity: 0, duration: 0.8 }, "-=0.4")
      .from(".swatch5", { x: -100, opacity: 0, duration: 0.8 }, "-=0.4")
      .from(".swatch6", { x: -100, opacity: 0, duration: 0.8 }, "-=0.4");
  }

  function initPage() {
    const tl = gsap.timeline({ paused: true });
    const audio = document.querySelector("#audio");
    const openCard = document.getElementById("open-card");
    const params = new URLSearchParams(window.location.search);
    const isCardOpened = params.get("opened") === "1";

    function markCardOpened() {
      const url = new URL(window.location.href);
      url.searchParams.set("opened", 1);
      window.history.replaceState({}, "", url);
    }

    if (isCardOpened) {
      gsap.set(".letter-section", { display: "none", opacity: 0 });
      gsap.set(".container", { display: "block", opacity: 1 });
      ScrollTrigger.refresh();
      return;
    }

    tl.set(".container", { display: "block", opacity: 1 })
      .set(".container .content", { opacity: 1 })
      .fromTo(".wax", { opacity: "1", y: 0, duration: 1.5 }, { opacity: "0", y: 120, duration: 1 },)
      .to(".group-name", { opacity: "0", y: -120, duration: 1.5 }, "<")
      .to(".left", { x: -250, duration: 2.5 },)
      .to(".right", { x: 250, duration: 2.5 }, "<")
      .set(".hand-click", { display: "none" }, "-=1")
      .to(".letter-section", {
        opacity: 0,
      },)
      .set(".letter-section", { display: "none" })
      .to(".container .content", {
        onComplete: () => {
          document.documentElement.classList.remove("is-opening");
          initAnimations();
          ScrollTrigger.refresh();
        }
      });

    if (!openCard) return;

    openCard.addEventListener("click", (e) => {
      document.documentElement.classList.add("is-opening");
      markCardOpened();

      if (audio && audio.paused) {
        audio.volume = 0.5
        audio.play().catch(err => {
          console.log("Autoplay blocked:", err);
        });
      }
      tl.play();
    });
  }

  function initLetterAnimation() {
    const section = qs(".letter-section");
    if (!section) return;

    const content = section.querySelector(".content");
    const letter = section.querySelector(".letter");
    const invitation = section.querySelector(".invitation");
    const joinUs = section.querySelector(".join-us");
    const coupleName = section.querySelector(".couple-name");
    const handClick = section.querySelector(".hand-click");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 95%",
        toggleActions: "play none none none",
      }
    });

    // =========================
    // Section intro
    // =========================


    tl.fromTo(
      content,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        clearProps: "filter"
      }
    );
    tl.fromTo(
      letter,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        clearProps: "filter"
      },
      "-=1"
    );

    tl.from(
      invitation,
      {
        x: -120,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.2)",
        transformOrigin: "center center"
      },
      "-=0.5"
    );

    tl.fromTo(
      joinUs,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
      },
      "-=1"
    );

    tl.fromTo(
      coupleName,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        clearProps: "filter"
      },
      "-=1"
    );

    if (handClick) {
      tl.fromTo(
        handClick,
        { opacity: 0, scale: 0.5, y: -10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "back.out(1.7)",
          onComplete: () => {
            // Sau khi xuất hiện xong thì bắt đầu nhấp nhô liên tục
            gsap.to(handClick, {
              scale: "+=0.1",
              duration: 0.8,
              ease: "power1.inOut",
              repeat: -1,
              yoyo: true
            });
          }
        },
        "-=0.3"
      );
    }

    // tl.fromTo(
    //   wife,
    //   { opacity: 0, x: 30 },
    //   {
    //     opacity: 1,
    //     x: 0,
    //     duration: 1,
    //     ease: "power2.out",
    //   },
    //   "-=1"
    // );

    // tl.fromTo(
    //   divider,
    //   {
    //     rotation: -120,
    //     scale: 0,
    //     opacity: 0
    //   },
    //   {
    //     rotation: 0,
    //     scale: 1,
    //     opacity: 1,
    //     duration: 1.2,
    //     ease: "back.out(1.6)",
    //     transformOrigin: "50% 50%"
    //   },
    //   "-=0.4"
    // );

    // tl.fromTo(
    //   ".welcome",
    //   { opacity: 0, y: 50, filter: "blur(10px)" },
    //   {
    //     opacity: 1,
    //     y: 0,
    //     filter: "blur(0px)",
    //     duration: 1,
    //     ease: "power2.out",
    //     clearProps: "filter"
    //   },
    //   "-=0.8"
    // );


    // tl.fromTo(
    //   ".subtext",
    //   { opacity: 0, y: 50, filter: "blur(10px)" },
    //   {
    //     opacity: 1,
    //     y: 0,
    //     filter: "blur(0px)",
    //     duration: 1,
    //     ease: "power2.out",
    //     clearProps: "filter"
    //   },
    //   "-=0.8"
    // );



    // tl.fromTo(
    //   ".open-card",
    //   { opacity: 0, y: 50, filter: "blur(10px)" },
    //   {
    //     opacity: 1,
    //     y: 0,
    //     filter: "blur(0px)",
    //     duration: 1,
    //     ease: "power2.out",
    //     clearProps: "filter"
    //   },
    //   "-=0.8"
    // );
    // tl.from(date, { y: 100, opacity: 0 }, "-=0.4");
  }

  /* ======================================================
       TIMELINE ANIMATION
    ====================================================== */

  function initTimeline() {
    const section = document.querySelector(".timeline");
    if (!section) return;

    const content = section.querySelector(".timeline-content");
    // const bg = section.querySelector(".cover-bg");
    // const divider = section.querySelector(".divider-flower");
    // const title = section.querySelector(".timeline-title");
    const items = section.querySelectorAll(".tl-item");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        toggleActions: "play none none reverse",
      }
    });

    // =========================
    // Section intro
    // =========================
    tl.fromTo(
      content,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        clearProps: "filter"
      }
    );

    // tl.from(
    //   bg,
    //   {
    //     rotateY: -180,
    //     scale: 0.8,
    //     opacity: 0,
    //     duration: 1.8,
    //     ease: "back.out(1.2)",
    //     transformOrigin: "center center"
    //   },
    //   "-=0.5"
    // );

    // tl.from([divider, title], {
    //   opacity: 0,
    //   y: 40,
    //   duration: 0.8,
    //   stagger: 0.15,
    //   ease: "power2.out"
    // }, "-=1.5");

    // =========================
    // Animate từng item theo thứ tự
    // =========================
    items.forEach((item, index) => {
      const icon = item.querySelector(".icon-animate");
      const time = item.querySelector(".time-and-title");
      // const label = item.querySelector(".label");
      const overlap = index === 0 ? 0 : 0.2 + index * 0.1;

      // Item fade
      tl.from(
        item,
        {
          opacity: 0,
          y: 60,
          duration: 0.6,
          ease: "power2.out"
        },
        `-=1.2`
      );

      // Icon pop
      if (icon) {
        tl.from(
          icon,
          {
            scale: 0,
            rotation: -120,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.6)"
          },
          "<0.2"
        );
      }

      // Time fade
      if (time) {
        tl.from(
          time,
          {
            opacity: 0,
            x: -50,
            duration: 1,
            ease: "power2.out"
          },
          "<0.2"
        );
      }

      // Time fade
      // if (label) {
      //   tl.from(
      //     label,
      //     {
      //       opacity: 0,
      //       x: -50,
      //       duration: 1,
      //       ease: "power2.out"
      //     },
      //     "<0.2"
      //   );
      // }
    });
  }

  /* ======================================================
       FAQ
    ====================================================== */

  function initFAQ() {
    const items = qsa(".faq-item");

    function openItem(el) {
      const content = qs(".faq-content", el);
      const icon = qs(".icon", el);
      if (!content || !icon) return;

      el.classList.add("active");

      gsap.to(content, { height: "auto", duration: 0.4, ease: "power2.out" });
      gsap.to(icon, {
        rotate: 180,
        duration: 0.3,
        onComplete: () => (icon.textContent = "−"),
      });
    }

    function closeItem(el) {
      const content = qs(".faq-content", el);
      const icon = qs(".icon", el);
      if (!content || !icon) return;

      el.classList.remove("active");

      gsap.to(content, { height: 0, duration: 0.3, ease: "power2.inOut" });
      gsap.to(icon, {
        rotate: 0,
        duration: 0.3,
        onComplete: () => (icon.textContent = "+"),
      });
    }

    items.forEach((item) => {
      const header = qs(".faq-header", item);
      const content = qs(".faq-content", item);
      if (!header) return;

      if (item.classList.contains("active")) {
        gsap.set(content, { height: "auto" });
      }

      header.addEventListener("click", () => {
        const isOpen = item.classList.contains("active");

        items.forEach((el) => {
          if (el !== item) closeItem(el);
        });

        isOpen ? closeItem(item) : openItem(item);
      });
    });
  }

  /* ======================================================
       COUNTDOWN
    ====================================================== */

  function startCountdown(targetDate) {
    const daysEl = qs("#days");
    const hoursEl = qs("#hours");
    const minsEl = qs("#mins");
    const secsEl = qs("#secs");

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const timer = setInterval(update, 1000);
    update();

    function update() {
      const distance = targetDate - Date.now();

      if (distance <= 0) {
        clearInterval(timer);
        daysEl.textContent =
          hoursEl.textContent =
          minsEl.textContent =
          secsEl.textContent =
          "00";
        return;
      }

      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const mins = Math.floor((distance % 3600000) / 60000);
      const secs = Math.floor((distance % 60000) / 1000);

      daysEl.textContent = String(days).padStart(2, "0");
      hoursEl.textContent = String(hours).padStart(2, "0");
      minsEl.textContent = String(mins).padStart(2, "0");
      secsEl.textContent = String(secs).padStart(2, "0");
    }
  }

  /* ======================================================
       RSVP
    ====================================================== */

  function clearRSVPValidationUI(form) {
    form.querySelectorAll(".form-group").forEach((group) => {
      group.classList.remove("is-invalid");
      const messageEl = group.querySelector(".field-error-message");
      if (messageEl) {
        messageEl.textContent = "";
      }
    });
  }

  function renderRSVPValidationUI(form, validation) {
    clearRSVPValidationUI(form);

    validation.errors.forEach(({ field, message }) => {
      const selectorMap = {
        confirm: ".form-group.confirm",
        name: ".form-group.name",
        guest_info: ".form-group.guest-info",
        related: ".form-group.related",
        note: ".form-group.note",
      };
      const group = form.querySelector(selectorMap[field] || `.form-group.${field}`);
      if (!group) return;

      group.classList.add("is-invalid");
      const messageEl = group.querySelector(".field-error-message");
      if (messageEl) {
        messageEl.textContent = message;
      }
    });
  }

  function bindRSVPFieldEvents(form) {
    const clearFieldError = (target) => {
      const group = target.closest(".form-group");
      if (!group) return;

      group.classList.remove("is-invalid");
      const messageEl = group.querySelector(".field-error-message");
      if (messageEl) {
        messageEl.textContent = "";
      }
    };

    form.addEventListener("input", (e) => {
      const target = e.target;
      if (target.matches("textarea, input[type='text'], input[type='number']")) {
        clearFieldError(target);
      }
    });

    form.addEventListener("change", (e) => {
      if (e.target.matches('input[name="confirm"], input[name="related"]')) {
        clearFieldError(e.target);
      }

      if (e.target.matches('input[name="related"]')) {
        const selectedValue = form.querySelector('input[name="related"]:checked')?.value?.trim().toLowerCase();
        if (selectedValue === "no" || selectedValue === "không") {
          const noteGroup = form.querySelector('.form-group.note');
          if (noteGroup) {
            noteGroup.classList.remove('is-invalid');
            const messageEl = noteGroup.querySelector('.field-error-message');
            if (messageEl) {
              messageEl.textContent = '';
            }
          }
        }
      }
    });
  }

  function validateRSVPForm(form, data, lang = "vi") {
    const messages = {
      vi: {
        title: "Thiếu thông tin",
        general: "Vui lòng điền đầy đủ thông tin bắt buộc trước khi gửi.",
        missingSelection: "Vui lòng chọn một lựa chọn về việc tham dự.",
        missingName: "Vui lòng nhập tên khách mời tham dự.",
        missingGuestInfo: "Vui lòng cung cấp thông tin liên hệ.",
        missingRelated: "Vui lòng cho biết có hạn chế hoặc dị ứng về ẩm thực hay không.",
        missingNote: "Vui lòng ghi rõ thêm thông tin hoặc yêu cầu.",
      },
      en: {
        title: "Missing information",
        general: "Please complete all required fields before submitting.",
        missingSelection: "Please select your availability.",
        missingName: "Please enter the name of the attending guest.",
        missingGuestInfo: "Please provide your contact information.",
        missingRelated: "Please let us know whether you have any dietary restrictions or allergies.",
        missingNote: "Please specify any additional notes or requests.",
      },
    };

    const t = messages[lang] || messages.vi;
    const errors = [];
    const selectedConfirm = form.querySelector('input[name="confirm"]:checked');
    const isCannotAttend = selectedConfirm?.id === "confirm-no";
    const relatedValue = String(data.related || "").trim().toLowerCase();
    const isRelatedNo = relatedValue === "no" || relatedValue === "không";

    if (!selectedConfirm) {
      errors.push({ field: "confirm", message: t.missingSelection });
    }

    if (!String(data.name || "").trim()) {
      errors.push({ field: "name", message: t.missingName });
    }

    if (!isCannotAttend) {
      if (!String(data.guest_info || "").trim()) {
        errors.push({ field: "guest_info", message: t.missingGuestInfo });
      }

      if (!String(data.related || "").trim()) {
        errors.push({ field: "related", message: t.missingRelated });
      }

      if (!isRelatedNo && !String(data.note || "").trim()) {
        errors.push({ field: "note", message: t.missingNote });
      }
    }

    return {
      isValid: errors.length === 0,
      message: errors.length
        ? `${t.general}\n\n- ${errors.map((error) => error.message).join("\n- ")}`
        : "",
      errors,
    };
  }

  async function handleFormSubmit(e, lang = "vi", sheet = "confirm") {
    e.preventDefault();
    const form = e.target;

    // form.addEventListener("submit", (e) => {
    //   e.preventDefault();

    //   const data = new FormData(form);
    //   console.log(Object.fromEntries(data));
    // });

    const formData = new FormData(form);
    const data = {
      name: formData.get("name") || "",
      confirm: formData.get("confirm") || "",
      guests_number: formData.get("guests_number") || "",
    };

    if (lang === "fr") {
      data.companion_name = formData.get("companion_name") || "";
      data.transport_needed = formData.get("transport_needed") || "";
      data.meal_preference = formData.get("meal_preference") || "";
      data.confirm_stay = formData.get("confirm_stay") || "";
      data.accommodation_guest_count = formData.get("accommodation_guest_count") || "";
      data.dietary = formData.get("dietary") || "";
      data.song = formData.get("song") || "";
      data.wish = formData.get("wish") || "";
    }

    // =========================
    // i18n Messages
    // =========================
    const messages = {
      vi: {
        sendingTitle: "Đang gửi...",
        sendingText: "Vui lòng chờ trong giây lát",
        successTitle: "Thành công!",
        successText:
          "Cảm ơn bạn đã xác nhận. Thông tin đã được chuyển đến cô dâu và chú rể rồi nha.",
        errorTitle: "Lỗi!",
        errorServer: "OPPS! Không tìm thấy server",
        errorRetry: "Thử lại",
      },
      en: {
        sendingTitle: "Sending...",
        sendingText: "Please wait a moment",
        successTitle: "Success!",
        successText:
          "Thank you for your confirmation. Your information has been forwarded to the bride and groom.",
        errorTitle: "Error!",
        errorServer: "OPPS! Server not found",
        errorRetry: "Try again",
      },

      fr: {
        sendingTitle: "Envoi en cours...",
        sendingText: "Veuillez patienter un instant",
        successTitle: "Merci pour votre réponse ! ♡",
        successHtml:
          '<p class="rsvp-notice__message">Votre réponse a bien été enregistrée.</p>' +
          '<p class="rsvp-notice__signoff">On vous embrasse !</p>' +
          '<p class="rsvp-notice__names">Fabien &amp; Le Thu</p>',
        errorTitle: "Erreur !",
        errorServer: "OUPS ! Serveur introuvable.",
        errorRetry: "Réessayer",
      }
    };

    const t = messages[lang] || messages.vi;
    const showSuccessNotice = () => Swal.fire({
      title: t.successTitle,
      ...(lang === "fr" ? { html: t.successHtml } : { text: t.successText }),
      icon: "success",
      customClass: lang === "fr" ? { popup: "rsvp-notice--fr" } : undefined,
      confirmButtonText: "OK",
      confirmButtonColor: "#3c7fc2",
    });
    // const validation = validateRSVPForm(form, data, lang);
    // renderRSVPValidationUI(form, validation);

    // if (!validation.isValid) {
    //   return;
    // }

    // =========================
    // Loading popup
    // =========================
    Swal.fire({
      title: t.sendingTitle,
      text: t.sendingText,
      icon: "info",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });



    // const sheetURL = "https://script.google.com/macros/s/AKfycbzUDTHL2n5V3EHfwKC-dqx9dd1xfa-pY4X8hdZiiLRWMs7YVhiw9tPz7eV2JUrH8r0m/exec?sheet=confirm";
    const sheetURL = `?sheet=${sheet}`;

    try {
      const res = await fetch(sheetURL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data),
      });

      // Nếu server lỗi HTTP
      if (!res.ok) {
        throw new Error("Server response not OK");
      }

      const result = await res.json().catch(() => null);

      if (!result) {
        Swal.fire({
          title: t.errorTitle,
          text: t.errorServer,
          icon: "error",
          confirmButtonText: t.errorRetry,
          confirmButtonColor: "#3c7fc2",
        });
        return;
      }

      form.reset();
      clearRSVPValidationUI(form);

      showSuccessNotice();
    } catch (error) {
      console.error("Error:", error);

      Swal.fire({
        title: t.errorTitle,
        text: error.message || t.errorServer,
        icon: "error",
        confirmButtonText: t.errorRetry,
        confirmButtonColor: "#3c7fc2",
      });
    }
  }

  function initRSVP() {
    const form = document.forms["rsvpForm"];
    const formFr = document.forms["rsvpForm-fr"];
    if (form) {
      bindRSVPFieldEvents(form);
      form.addEventListener("submit", (e) => handleFormSubmit(e, "vi", "confirm"));
    }

    if (formFr) {
      // bindRSVPFieldEvents(formFr);
      formFr.addEventListener("submit", (e) => handleFormSubmit(e, "fr", "confirm-fr"));
    }
  }

  function initAnimations() {
    const animationMap = {
      "flip": gsapFlipIn,
      "flip-yoyo": gsapFlipInThenYoyo,

      "fade-in": gsapFadeIn,
      "fade-in-end": gsapFadeInForEnd,
      "fade-in-yoyo": gsapFadeInThenYoyo,
      "fade-in-pulse": gsapFadeInThenPulse,

      "fade-right": gsapFadeRight,
      "fade-left": gsapFadeLeft,
      "fade-up": gsapFadeUp,
      "fade-down": gsapFadeDown,

      "rotate-bl": gsapRotateBottomLeft,
      "rotate-br": gsapRotateBottomRight,
      "rotate-bl-yoyo": gsapRotateBottomLeftThenYoyo,
      "rotate-br-yoyo": gsapRotateBottomRightThenYoyo,

      "flip-vertical-left": gsapFlipVerticalLeft,
      "flip-vertical-bottom": gsapFlipVerticalBottom,

      "roll-in-left": gsapRollInLeft,
      "roll-in-right": gsapRollInRight,
      "rotate-bl--float": gsap_rotate_bl__float,
    };

    document.querySelectorAll("[data-animate]").forEach((el) => {
      const type = el.dataset.animate;
      const fn = animationMap[type];

      if (!fn) {
        console.warn(`Animation "${type}" not found.`);
        return;
      }

      const options = {
        delay: parseFloat(el.dataset.animateDelay) || 0,
        duration: parseFloat(el.dataset.animateDuration) || 1,
        scrollStart: el.dataset.animateScrollStart || "top 85%",
      };

      fn(el, options);
    });
  }

  /* ======================================================
       BOOTSTRAP
    ====================================================== */

  function init() {
    gsap.registerPlugin(ScrollTrigger);
    initPage();
    // initLetterAnimation();
    initAnimations();
    // loadGuest();
    initSwiper();
    initMusic();
    // initDresscodeAnimation();
    initTimeline();
    // initFAQ();
    initRSVP();
    startCountdown(new Date("2027-02-27T17:30:00"));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
