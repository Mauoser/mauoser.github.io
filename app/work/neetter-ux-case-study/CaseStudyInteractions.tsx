"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Enhance the server-rendered anchor links and screenshot figures in place.
 * All comparisons and full-size image links remain usable before hydration. */
export function CaseStudyInteractions({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const article = root.current;
    if (!article) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const tabList = article.querySelector<HTMLElement>("[data-tab-list]");
    const tabs = Array.from(article.querySelectorAll<HTMLAnchorElement>("[data-tab]"));
    const panels = tabs.map((tab) => article.querySelector<HTMLElement>(tab.hash));

    function selectTab(index: number, focus = false, updateHash = false) {
      const selectedTab = tabs[index];
      if (!selectedTab) return;
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position]!.hidden = !selected;
      });
      if (focus) selectedTab.focus();
      if (updateHash) history.replaceState(null, "", selectedTab.hash);
    }

    if (tabList && tabs.length && panels.every(Boolean)) {
      function selectFromHash() {
        const index = tabs.findIndex((tab) => tab.hash === location.hash);
        if (index >= 0) selectTab(index);
      }

      tabList.setAttribute("role", "tablist");
      tabs.forEach((tab, index) => {
        const panel = panels[index]!;
        tab.id = `tab-${panel.id}`;
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", tab.id);
        tab.addEventListener(
          "click",
          (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            selectTab(index, false, true);
          },
          options
        );
        tab.addEventListener(
          "keydown",
          (event) => {
            const destinations: Record<string, number> = {
              ArrowLeft: (index - 1 + tabs.length) % tabs.length,
              ArrowRight: (index + 1) % tabs.length,
              Home: 0,
              End: tabs.length - 1,
              " ": index,
            };
            const destination = destinations[event.key];
            if (destination === undefined) return;
            event.preventDefault();
            selectTab(destination, true, true);
          },
          options
        );
      });
      selectTab(0);
      selectFromHash();
      window.addEventListener("hashchange", selectFromHash, options);
    }

    const dialog = article.querySelector<HTMLDialogElement>(".image-dialog");
    const image = dialog?.querySelector("img");
    const caption = dialog?.querySelector("figcaption");
    const closeButton = dialog?.querySelector("button");
    let trigger: HTMLAnchorElement | undefined;
    if (dialog && image && caption && closeButton) {
      article.querySelectorAll<HTMLAnchorElement>(".zoomable").forEach((link) => {
        link.addEventListener(
          "click",
          (event) => {
            if (
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              typeof dialog.showModal !== "function"
            )
              return;
            event.preventDefault();
            trigger = link;
            image.src = link.href;
            image.alt = link.querySelector("img")?.alt ?? "";
            caption.textContent =
              link
                .closest("figure")
                ?.querySelector("figcaption")
                ?.innerText.trim()
                .replace(/\s+/g, " ") ?? "";
            dialog.showModal();
            closeButton.focus();
          },
          options
        );
      });
      closeButton.addEventListener("click", () => dialog.close(), options);
      dialog.addEventListener(
        "click",
        (event) => {
          if (event.target === dialog) dialog.close();
        },
        options
      );
      dialog.addEventListener("close", () => trigger?.focus(), options);
    }

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <article className="ux-case-study" ref={root}>
      {children}
      <dialog className="image-dialog" aria-label="Enlarged prototype screenshot">
        <button type="button" className="dialog-close">
          Close <span aria-hidden="true">×</span>
        </button>
        <figure>
          <img alt="" />
          <figcaption />
        </figure>
      </dialog>
    </article>
  );
}
