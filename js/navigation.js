for (const nav of document.querySelectorAll(".nav, .navbar")) {
    const toggle = nav.querySelector(".nav-toggle");
    const menuId = toggle?.getAttribute("aria-controls");
    const menu = menuId ? document.getElementById(menuId) : null;

    if (!toggle || !menu) continue;

    const setOpen = (open) => {
        nav.dataset.open = String(open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    toggle.addEventListener("click", () => {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a, button")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
        if (nav.dataset.open === "true" && !nav.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.dataset.open === "true") {
            setOpen(false);
            toggle.focus();
        }
    });

    const desktopBreakpoint = nav.classList.contains("navbar") ? "(min-width: 769px)" : "(min-width: 1051px)";
    window.matchMedia(desktopBreakpoint).addEventListener("change", (event) => {
        if (event.matches) setOpen(false);
    });
}
