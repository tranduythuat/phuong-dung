(function () {
    "use strict";

    var SUPPORTED_LANGS = ["vi", "en"];
    var DEFAULT_LANG = "vi";

    /* =========================================================
     * Translation dictionary
     * Keys map to data-i18n / data-i18n-placeholder attributes.
     * Values can contain simple HTML (span/br/strong) since some
     * source strings already include inline markup.
     * ========================================================= */
    var translations = {
        vi: {
            "story.title": "Chúng <br>mình",
            "letter.invitation": "Trân trọng kính mời",
            "story.intro": "MỖI CÂU CHUYỆN TÌNH YÊU ĐỀU CÓ MỘT KHỞI ĐẦU.",
            "story.beginning": "Câu chuyện của Quang Dũng & Thu Phương bắt đầu từ một cuộc gặp gỡ, và hôm nay sẽ được viết tiếp bằng một lời hứa gắn bó trọn đời.",
            "story.welcome": "Quang Dũng & Thu Phương vô cùng hạnh phúc khi được đón tiếp Quý quan khách đến chung vui và chứng kiến khoảnh khắc đặc biệt, thiêng liêng trong hành trình yêu thương của hai người.",
            "bride.parents": "ÔNG - BÀ: <span class=\"bold\">Nguyễn Duy Trình - Nguyễn Thị Hồng Hạnh</span>",
            "groom.parents": "ÔNG - BÀ: <span class=\"bold\">Lê Mộng Giao - Trần Thị Á Châu</span>",
            "invitation.text": "Trân trọng kính mời Quý quan khách <br>dành thời gian đến tham dự Lễ Thành Hôn của",
            "couple.names": "Quang Dũng & Thu Phương",
            "reception.time": "TIỆC MỪNG ĐƯỢC TỔ CHỨC VÀO LÚC 17H30:",
            "reception.date": "Thứ Bảy | 06.03.2027",
            "location.label": "Tại địa điểm",
            "location.name": "White Palace",
            "location.address": "588 Phạm Văn Đồng, Phường Hiệp Bình, Thành phố Hồ Chí Minh",
            "location.map": "MAPS",
            "timeline.title": "Timeline",
            "timeline.guest_arrival": "<span>17:30</span> | Đón khách + Photobooth",
            "timeline.ceremony": "<span>18:30</span> | Nghi thức lễ cưới",
            "timeline.dinner": "<span>19:00</span> | Khai tiệc",
            "timeline.dance": "<span>19:30</span> | Giao lưu văn nghệ + Game",
            "dresscode.title": "Dresscode",
            "dresscode.text": "<span class=\"bold\">Trang phục trang trọng & lịch sự.</span> <br>Quý quan khách hãy tự tin lựa chọn màu sắc trang phục yêu thích nhé! <br>Sự hiện diện của quý quan khách chính là món quà ý nghĩa nhất <br>đối với cô dâu & chú rể trong ngày trọng đại này.",
            "our_story.title": "Chuyện của chúng mình",
            "our_story.paragraph1": "Cả hai cùng đến Canada để học tập và xây dựng cuộc sống mới. Từ một cuộc gặp gỡ, Quang Dũng & Thu Phương dần quen biết, tìm hiểu và trở thành một phần trong cuộc sống của nhau.",
            "our_story.paragraph2": "Sau hơn 6 năm bên nhau, cùng trải qua những vui buồn, những chuyến đi và nhiều dấu mốc đáng nhớ, cả hai quyết định sẽ cùng nhau bước sang một chặng đường mới.",
            "our_story.paragraph3": "Quang Dũng & Thu Phương rất vui và trân trọng sự hiện diện của Quý quan khách trong ngày đặc biệt này!",
            "album.title": "Album photo",
            "rsvp.title": "Xác nhận tham dự",
            "rsvp.description": "Để công tác đón tiếp và chuẩn bị cho ngày vui được chu đáo nhất, kính mong Quý quan khách vui lòng xác nhận sự hiện diện trước ngày 16/02/2027. <br>Sự hiện diện của Quý quan khách là niềm vinh hạnh và là niềm vui lớn đối với gia đình hai bên trong ngày trọng đại này.",
            "rsvp.yes": "SẼ THAM DỰ",
            "rsvp.no": "Rất tiếc <br> không thể tham dự",
            "rsvp.guest_name": "Tên Khách Mời",
            "rsvp.guest_count": "Số Người Đi Kèm",
            "rsvp.submit": "Xác nhận",
            "thanks.paragraph1": `Mỗi câu chuyện tình yêu đều trở nên ý nghĩa hơn khi có những người thân yêu cùng đồng hành. Và Quang Dũng &
            Thu Phương thật may mắn khi luôn có Quý quan khách bên cạnh trong hành trình của mình.`,
            "thanks.paragraph2": `Cảm ơn gia đình, người thân và bạn bè đã dành tình yêu thương, sẻ chia những niềm vui, tiếng cười và cùng
            tạo nên những kỷ niệm đáng nhớ. Hơn hết, vẫn còn thật nhiều khoảnh khắc đẹp đang chờ được viết tiếp.`,
            "thanks.paragraph3": `Quang Dũng & Thu Phương mong được đón tiếp Quý quan khách, cùng chia sẻ niềm vui và lưu giữ những khoảnh
            khắc đáng nhớ trong ngày trọng đại.`,
            "thanks.paragraph4": `Trân trọng và yêu thương!`,
            "countdown.title": "Cùng đếm ngược nhé...",
            "countdown.subtitle": "Cho ngày hạnh phúc nhất đời chúng mình!",
            "countdown.days": "Ngày",
            "countdown.hours": "Giờ",
            "countdown.minutes": "Phút",
            "countdown.seconds": "Giây",
            "music.label": "Turn the</br> Music on"
        },
        en: {
            "story.title": "Our Story",
            "letter.invitation": "You are cordially invited",
            "story.intro": "EVERY LOVE STORY HAS A BEGINNING.",
            "story.beginning": "Jack & Lisa’s story began with a chance meeting, grew through the years, and has brought them to this beautiful moment. Now, they are ready to make a lifelong promise to one another and begin a new chapter together.",
            "story.welcome": "It would mean so much to have you there to share in their happiness, celebrate their love, and witness the beginning of their life together as husband and wife. Your presence will make this special day even more meaningful.",
            "bride.parents": "Mr: Duy Trinh Nguyen - Mrs: Thi Hong Hanh Nguyen",
            "groom.parents": "Mr: Mong Giao Le - Mrs: Thi A Chau Tran",
            "invitation.text": "You're invited to celebrate the wedding of",
            "couple.names": "Jack Le & Lisa Nguyen",
            "reception.time": "THE WEDDING RECEPTION WILL BEGIN AT 5:30 PM:",
            "reception.date": "Saturday | March 06, 2027",
            "location.label": "Venue",
            "location.name": "White Palace",
            "location.address": "588 Pham Van Dong Street, Hiep Binh Ward, Ho Chi Minh City",
            "location.map": "MAP",
            "timeline.title": "Timeline",
            "timeline.guest_arrival": "<span>05:30 PM</span> | Guest Arrival & Photobooth",
            "timeline.ceremony": "<span>06:30 PM</span> | Wedding Ceremony",
            "timeline.dinner": "<span>07:00 PM</span> | Dinner Reception",
            "timeline.dance": "<span>07:30 PM</span> | Dance & Games",
            "dresscode.title": "Dress Code",
            "dresscode.text": "<span class=\"bold\">Formal and elegant attire.</span> <br>Feel free to choose any colours you love and feel confident wearing! <br>Your presence is the most meaningful gift to Jack & Lisa on their special day.",
            "our_story.title": "Our Story",
            "our_story.paragraph1": "Both came to Canada to pursue their studies and build a new life. Through a chance encounter, Jack & Lisa got to know each other, grew closer, and became an important part of each other’s lives.",
            "our_story.paragraph2": "After more than six years together, sharing life’s ups and downs, travelling, and creating countless memorable moments, they have decided to embark on a new chapter together.",
            "our_story.paragraph3": "Jack & Lisa would be delighted and honoured to have you join them in celebrating this special occasion!",
            "album.title": "Photo Album",
            "rsvp.title": "Attendance confirmation",
            "rsvp.description": "To ensure that every detail is thoughtfully prepared for this special occasion, we kindly ask that you confirm your attendance by February 16, 2027.<br>Your presence would be a great honour and a joy to both families as we celebrate this meaningful day together.",
            "rsvp.yes": "Yes, I’ll Be There",
            "rsvp.no": "Sorry, I Won’t <br> Be Able to Attend",
            "rsvp.guest_name": "Guest Name",
            "rsvp.guest_count": "Number of Guests",
            "rsvp.submit": "Confirm",
            "thanks.paragraph1": `Every love story is made more beautiful by the people who are part of it, and you are among those we hold closest to our hearts.`,
            "thanks.paragraph2": `Thank you for being part of our journey, for the love that has shaped us, the laughter we have shared, and the memories we have yet to make.`,
            "thanks.paragraph3": `We can’t wait to celebrate this special day surrounded by the people who mean the most to us.`,
            "thanks.paragraph4": `With all our love,<br> Jack & Lisa`,
            "countdown.title": "Counting down to <br> our big day...",
            "countdown.subtitle": "Until the happiest day of our lives!",
            "countdown.days": "Days",
            "countdown.hours": "Hours",
            "countdown.minutes": "Minutes",
            "countdown.seconds": "Seconds",
            "music.label": "Turn the</br> Music on"
        }
    };

    var switcherLabels = { vi: "English", en: "Tiếng Việt" };

    function isSupported(lang) {
        return SUPPORTED_LANGS.indexOf(lang) !== -1;
    }

    function getLangFromURL() {
        var params = new URLSearchParams(window.location.search);
        var lang = params.get("lang");
        return isSupported(lang) ? lang : null;
    }

    function updateURL(lang) {
        try {
            var url = new URL(window.location.href);
            url.searchParams.set("lang", lang);
            window.history.replaceState({}, "", url.toString());
        } catch (e) {
            /* ignore for very old browsers */
        }
    }

    function applyTranslations(lang) {
        var dict = translations[lang] || translations[DEFAULT_LANG];

        document.documentElement.setAttribute("lang", lang);

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
            var key = el.getAttribute("data-i18n-placeholder");
            if (dict[key] !== undefined) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        var switcher = document.getElementById("langSwitcher");
        if (switcher) {
            switcher.textContent = switcherLabels[lang] || switcherLabels[DEFAULT_LANG];
            switcher.setAttribute("data-current-lang", lang);
        }
    }

    function hidePopup() {
        var overlay = document.getElementById("langOverlay");
        if (overlay) {
            overlay.classList.remove("is-visible");
        }
    }

    function showPopup() {
        var overlay = document.getElementById("langOverlay");
        if (overlay) {
            overlay.classList.add("is-visible");
        }
    }

    function selectLang(lang, options) {
        if (!isSupported(lang)) return;
        var opts = options || {};

        applyTranslations(lang);
        updateURL(lang);
        hidePopup();

        if (!opts.silent) {
            document.dispatchEvent(
                new CustomEvent("langchange", { detail: { lang: lang } })
            );
        }
    }

    function initPopupButtons() {
        document.querySelectorAll(".lang-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                selectLang(btn.getAttribute("data-lang"));
            });
        });
    }

    function initSwitcher() {
        var switcher = document.getElementById("langSwitcher");
        if (!switcher) return;
        switcher.addEventListener("click", function () {
            var current = switcher.getAttribute("data-current-lang") || DEFAULT_LANG;
            var next = current === "vi" ? "en" : "vi";
            selectLang(next);
        });
    }

    function init() {
        initPopupButtons();
        initSwitcher();

        var urlLang = getLangFromURL();

        if (urlLang) {
            // Language is chosen via URL param; no popup needed.
            applyTranslations(urlLang);
        } else {
            // No lang param: show the language picker so the visitor can choose.
            applyTranslations(DEFAULT_LANG);
            showPopup();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
