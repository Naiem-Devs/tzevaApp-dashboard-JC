(function ($) {
	"use strict";

	// menu
	$(".sideBar-Btn").click(function (event) {
		event.preventDefault();
		$(this).toggleClass("active");
		$(".box-body").toggleClass("body-full");
	});

	// Header notify-dropdown
	const btn = document.getElementById("notifyBtn");
	const list = document.getElementById("notifyList");

	btn.addEventListener("click", () => {
		list.classList.toggle("show");
	});

	// Click outside to hide
	document.addEventListener("click", function (e) {
		if (!document.querySelector(".notification-wrapper").contains(e.target)) {
			list.classList.remove("show");
		}
	});

	// Header user-dropdown
	const userBtn = document.getElementById("userBtn");
	const userMenu = document.getElementById("userMenu");

	userBtn.addEventListener("click", () => {
		userMenu.classList.toggle("show");
	});

	// outside click hide menu
	document.addEventListener("click", function (e) {
		if (!document.querySelector(".user-dropdown-wrapper").contains(e.target)) {
			userMenu.classList.remove("show");
		}
	});

	$(".select-blk").niceSelect();
})(jQuery);
