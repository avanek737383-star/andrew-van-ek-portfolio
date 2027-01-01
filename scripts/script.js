// Shared portfolio interactions

(function () {
	"use strict";

	var apiUrl = "https://nucwol3-ssd.taile72a68.ts.net/website-chat";
	var statusUrl = "https://nucwol3-ssd.taile72a68.ts.net/website-chat/stats";
	var waiting = false;

	function createResponsiveNavigation() {
		var nav = document.querySelector("nav.tablet-desktop");
		if (!nav) return;
		var menu = nav.querySelector("ul");
		if (!menu) return;
		menu.id = "site-navigation";

		// Mobile header bar with Menu toggle on left and search bar on right
		var mobileHeader = nav.querySelector(".nav-mobile-header");
		var button;
		if (!mobileHeader) {
			mobileHeader = document.createElement("div");
			mobileHeader.className = "nav-mobile-header";

			button = document.createElement("button");
			button.className = "nav-toggle";
			button.type = "button";
			button.setAttribute("aria-expanded", "false");
			button.setAttribute("aria-controls", menu.id);
			button.innerHTML = '<span class="nav-toggle-icon" aria-hidden="true"><i></i><i></i><i></i></span>';
			button.setAttribute("aria-label", "Toggle navigation menu");
			mobileHeader.appendChild(button);

			var searchWrap = document.createElement("div");
			searchWrap.className = "nav-mobile-search-wrap";
			searchWrap.innerHTML = '<form class="nav-mobile-search-form" action="search.html" method="GET" role="search">' +
				'<input type="search" name="q" placeholder="Search site..." class="nav-mobile-search-input" aria-label="Search entire website" autocomplete="off" />' +
				'<button type="submit" class="nav-mobile-search-btn" aria-label="Submit search">' +
					'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
				'</button>' +
			'</form>';
			mobileHeader.appendChild(searchWrap);

			nav.insertBefore(mobileHeader, menu);
		} else {
			button = mobileHeader.querySelector(".nav-toggle");
		}

		var searchInput = mobileHeader.querySelector(".nav-mobile-search-input");
		if (searchInput) {
			searchInput.addEventListener("focus", function () {
				if (nav.classList.contains("nav-open")) {
					setOpen(false);
				}
			});
		}

		var searchForm = mobileHeader.querySelector(".nav-mobile-search-form");
		if (searchForm) {
			searchForm.addEventListener("submit", function (e) {
				var query = (searchInput ? searchInput.value : "").trim().toLowerCase();
				if (!query) {
					e.preventDefault();
					if (window.location.pathname.endsWith("search.html")) {
						var pageInput = document.getElementById("search-page-input");
						if (pageInput) pageInput.focus();
					} else if (typeof window.openSpotlightModal === "function") {
						window.openSpotlightModal();
					} else {
						var trigger = document.getElementById("nav-search-trigger");
						if (trigger) trigger.click();
					}
					return;
				}
				// Mobile Easter Egg Interception: launch directly without navigation!
				if (window.PortfolioEasterEggs && typeof window.PortfolioEasterEggs.trigger === "function") {
					if (window.PortfolioEasterEggs.trigger(query)) {
						e.preventDefault();
						if (searchInput) searchInput.blur();
						return;
					}
				}
			});
		}

		function closeAllDropdowns() {
			nav.querySelectorAll(".nav-item-dropdown.dropdown-open").forEach(function (el) {
				el.classList.remove("dropdown-open");
				var t = el.querySelector(".nav-dropdown-toggle");
				if (t) t.setAttribute("aria-expanded", "false");
			});
		}

		function setOpen(open) {
			nav.classList.toggle("nav-open", open);
			button.setAttribute("aria-expanded", String(open));
			if (!open) {
				closeAllDropdowns();
			} else {
				lastScrollY = window.scrollY;
			}
		}

		button.addEventListener("click", function () {
			setOpen(!nav.classList.contains("nav-open"));
		});

		// Wire up dropdown buttons for click / touch
		var dropdownToggles = nav.querySelectorAll(".nav-dropdown-toggle");
		dropdownToggles.forEach(function (toggle) {
			toggle.addEventListener("click", function (e) {
				e.stopPropagation();
				var parentItem = toggle.closest(".nav-item-dropdown");
				if (!parentItem) return;
				var wasOpen = parentItem.classList.contains("dropdown-open");

				// Close other dropdowns
				nav.querySelectorAll(".nav-item-dropdown.dropdown-open").forEach(function (other) {
					if (other !== parentItem) {
						other.classList.remove("dropdown-open");
						var otherBtn = other.querySelector(".nav-dropdown-toggle");
						if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
					}
				});

				parentItem.classList.toggle("dropdown-open", !wasOpen);
				toggle.setAttribute("aria-expanded", String(!wasOpen));
				if (!wasOpen && window.innerWidth <= 1024) {
					setTimeout(function () {
						toggle.scrollIntoView({ behavior: "smooth", block: "nearest" });
					}, 50);
				}
			});
		});

		// Mark dropdown toggle as active if a child link is aria-current="page"
		nav.querySelectorAll(".nav-item-dropdown").forEach(function (dropdown) {
			if (dropdown.querySelector('[aria-current="page"]')) {
				var toggle = dropdown.querySelector(".nav-dropdown-toggle");
				if (toggle) {
					toggle.classList.add("nav-dropdown-active");
				}
			}
		});

		menu.addEventListener("click", function (event) {
			if (event.target.closest("a")) {
				setOpen(false);
			}
		});

		document.addEventListener("click", function (event) {
			if (!nav.contains(event.target)) {
				setOpen(false);
				closeAllDropdowns();
			}
		});

		document.addEventListener("keydown", function (event) {
			if (event.key === "Escape") {
				setOpen(false);
				closeAllDropdowns();
				button.focus();
			}
		});

		// Auto-collapse mobile drawer if the page is scrolled (ignore when interacting inside nav drawer)
		var navInteracting = false;
		nav.addEventListener("touchstart", function () {
			navInteracting = true;
		}, { passive: true });
		nav.addEventListener("touchend", function () {
			setTimeout(function () { navInteracting = false; }, 400);
		}, { passive: true });
		nav.addEventListener("touchcancel", function () {
			navInteracting = false;
		}, { passive: true });

		var lastScrollY = window.scrollY;
		window.addEventListener("scroll", function () {
			if (nav.classList.contains("nav-open")) {
				if (!navInteracting && Math.abs(window.scrollY - lastScrollY) > 30) {
					setOpen(false);
				}
			}
			lastScrollY = window.scrollY;
		}, { passive: true });

		window.addEventListener("resize", function () {
			if (window.innerWidth > 1024) {
				setOpen(false);
				closeAllDropdowns();
			}
		});
	}

	function createContactTools() {
		var copyButton = document.querySelector("[data-copy-email]");
		if (!copyButton) return;
		copyButton.addEventListener("click", async function () {
			var original = copyButton.textContent;
			var email = copyButton.getAttribute("data-copy-email");
			try {
				if (navigator.clipboard && window.isSecureContext) {
					await navigator.clipboard.writeText(email);
				} else {
					var temporary = document.createElement("textarea");
					temporary.value = email;
					temporary.setAttribute("readonly", "");
					temporary.style.position = "fixed";
					temporary.style.opacity = "0";
					document.body.appendChild(temporary);
					temporary.select();
					if (!document.execCommand("copy")) throw new Error("Copy failed");
					document.body.removeChild(temporary);
				}
				copyButton.textContent = "Copied";
			} catch (error) {
				window.prompt("Copy this email address:", email);
				copyButton.textContent = "Select and copy";
			}
			window.setTimeout(function () {
				copyButton.textContent = original;
			}, 1800);
		});
	}

	var STORAGE_KEY = "nemo_chat_history";
	var STORAGE_OPEN_KEY = "nemo_chat_open";
	var STORAGE_PENDING_KEY = "nemo_chat_pending";
	var DEFAULT_WELCOME = "Hi! I'm Van Ek, Andrew's local AI. Ask me about Andrew's experience, skills, or this local-AI project.";

	function createChat() {
		// 1. Phone AI Voice Hotline Widget (Fixed Lower-Left on all screens)
		var phoneWrapper = document.createElement("aside");
		phoneWrapper.className = "portfolio-phone";
		phoneWrapper.id = "portfolio-phone";
		// Both widgets render immediately with the page, like ordinary
		// page furniture. Availability is no longer a gate on their
		// appearance; checkAvailability() below only drives the busy
		// state shown inside the panels once opened.
		phoneWrapper.innerHTML = [
			'<button class="portfolio-phone-toggle" type="button" aria-expanded="false" aria-controls="portfolio-phone-panel" title="Call AI Telephone Hotline (+1 912-915-3851)" aria-label="Call Van Ek AI Voice Hotline (+1 912-915-3851)">',
			'  <span class="phone-toggle-icon" aria-hidden="true">📞</span>',
			'  <span class="phone-toggle-label">+1 (912) 915-3851 · AI Hotline</span>',
			'</button>',
			'<section id="portfolio-phone-panel" class="portfolio-phone-panel" aria-label="Voice AI Telephone Hotline" hidden>',
			'  <header class="portfolio-phone-header">',
			'    <div class="phone-header-title">',
			'      <strong>📞 Voice AI Hotline · Talk to Van Ek</strong>',
			'      <span>Direct telephony bridge to local VanEk-1.5B</span>',
			'    </div>',
			'    <div class="portfolio-chat-controls">',
			'      <button class="portfolio-phone-close" type="button" aria-label="Close hotline tutorial">&times;</button>',
			'    </div>',
			'  </header>',
			'  <div class="portfolio-phone-body">',
			'    <div class="phone-busy-banner" role="status" hidden>',
			'      <p class="availability-message">⏳ Checking whether Van Ek is available right now...</p>',
			'    </div>',
			'    <div class="phone-number-banner">',
			'      <div class="phone-banner-digits">+1 (912) 915-3851</div>',
			'      <div class="phone-banner-actions">',
			'        <a href="tel:+19129153851" class="phone-action-btn phone-action-call">Call Hotline 📞</a>',
			'        <button type="button" class="phone-action-btn phone-action-copy" id="phone-copy-btn">Copy Number 📋</button>',
			'      </div>',
			'    </div>',
			'    <div class="phone-tutorial-section">',
			'      <h4 class="phone-tutorial-title">Quick Voice Tutorial &amp; How It Works</h4>',
			'      <ol class="phone-tutorial-steps">',
			'        <li><strong>Dial From Any Phone:</strong> Call from your mobile carrier, landline, or VoIP. No special app or user registration is required.</li>',
			'        <li><strong>PIN-Free Instant Connection:</strong> Calls connect directly into Andrew\'s homelab Twilio PSTN gateway without prompting for a security code or PIN.</li>',
			'        <li><strong>Speak Aloud Naturally:</strong> Twilio streams your audio with real-time speech transcription. The local PC GPU (VanEk-1.5B, Andrew&rsquo;s own fine-tune) generates general-purpose spoken answers and reads them aloud.</li>',
			'        <li><strong>Hang Up When Finished:</strong> When you\'re done conversing, simply hang up your phone. No trigger phrases like &ldquo;goodbye&rdquo; or &ldquo;exit&rdquo; are needed.</li>',
			'      </ol>',
			'      <div class="phone-guardrails-box">',
			'        <strong>⚡ Live Operating Guardrails:</strong>',
			'        <ul>',
			'          <li>5-minute session limit per call</li>',
			'          <li>1 call per 15 minutes per caller ID</li>',
			'          <li>30-minute GPU memory idle-unload timer</li>',
			'          <li>Automatic friendly deferral while the host PC is busy with other work</li>',
			'        </ul>',
			'      </div>',
			'    </div>',
			'  </div>',
			'</section>'
		].join("");
		document.body.appendChild(phoneWrapper);

		// 2. AI Chatbot Widget (Fixed Lower-Right on all screens)
		var chatWrapper = document.createElement("aside");
		chatWrapper.className = "portfolio-chat";
		chatWrapper.id = "portfolio-chat";
		chatWrapper.innerHTML = [
			'<div class="chat-toggle-container">',
			'  <button class="portfolio-chat-toggle" type="button" aria-expanded="false" aria-controls="portfolio-chat-panel" title="Chat with Van Ek AI" aria-label="Chat with Van Ek, Andrew\'s Local AI">',
			'    <span class="chat-toggle-icon" aria-hidden="true">🤖</span>',
			'    <span class="chat-toggle-text" aria-hidden="true">Ask Van Ek</span>',
			'  </button>',
			'</div>',
			'<div class="portfolio-chat-toast" role="status" aria-live="polite" hidden>',
			'  <p class="chat-toast-message">⏳ Checking whether Van Ek is available right now...</p>',
			'  <button class="chat-toast-close" type="button" aria-label="Dismiss Van Ek availability notice">&times;</button>',
			'</div>',
			'<section id="portfolio-chat-panel" class="portfolio-chat-panel" aria-label="Portfolio AI assistant" hidden>',
			'  <header class="portfolio-chat-header">',
			'    <div><strong>Van Ek · Andrew\'s Local AI</strong><span>VanEk-1.5B · privately hosted</span></div>',
			'    <div class="portfolio-chat-controls">',
			'      <button class="portfolio-chat-clear" type="button" aria-label="Clear chat" title="Clear chat history">Clear</button>',
			'      <button class="portfolio-chat-close" type="button" aria-label="Close chat">&times;</button>',
			'    </div>',
			'  </header>',
			'  <div class="portfolio-chat-busy" role="status" hidden>',
			'    <p class="availability-message">⏳ Checking whether Van Ek is available right now...</p>',
			'  </div>',
			'  <div class="portfolio-chat-messages" role="log" aria-live="polite"></div>',
			'  <form class="portfolio-chat-form">',
			'    <label class="sr-only" for="portfolio-chat-input">Message</label>',
			'    <textarea id="portfolio-chat-input" rows="1" maxlength="1000" autocomplete="off" placeholder="Ask about Andrew..." aria-describedby="portfolio-chat-help" required></textarea>',
			'    <button type="submit">Send</button>',
			'  </form>',
			'  <p id="portfolio-chat-help" class="portfolio-chat-note">Shift+Enter for a new line.<br>Portfolio questions only. 5 messages/minute per IP.<br>Prompts are logged privately for abuse review; avoid sharing sensitive information.</p>',
			'</section>'
		].join("");
		document.body.appendChild(chatWrapper);

		var chatToggle = chatWrapper.querySelector(".portfolio-chat-toggle");
		var chatPanel = chatWrapper.querySelector(".portfolio-chat-panel");
		var chatClose = chatWrapper.querySelector(".portfolio-chat-close");
		var clear = chatWrapper.querySelector(".portfolio-chat-clear");
		var form = chatWrapper.querySelector(".portfolio-chat-form");
		var input = chatWrapper.querySelector("#portfolio-chat-input");
		var messages = chatWrapper.querySelector(".portfolio-chat-messages");

		var phoneToggle = phoneWrapper.querySelector(".portfolio-phone-toggle");
		var phonePanel = phoneWrapper.querySelector(".portfolio-phone-panel");
		var phoneClose = phoneWrapper.querySelector(".portfolio-phone-close");
		var phoneCopyBtn = phoneWrapper.querySelector("#phone-copy-btn");
		var chatBusy = chatWrapper.querySelector(".portfolio-chat-busy");
		var chatToast = chatWrapper.querySelector(".portfolio-chat-toast");
		var chatToastMessage = chatWrapper.querySelector(".chat-toast-message");
		var chatToastClose = chatWrapper.querySelector(".chat-toast-close");
		var toastWaiting = false;
		var chatNote = chatWrapper.querySelector(".portfolio-chat-note");
		var phoneBusy = phoneWrapper.querySelector(".phone-busy-banner");
		var phoneBanner = phoneWrapper.querySelector(".phone-number-banner");
		var phoneTutorial = phoneWrapper.querySelector(".phone-tutorial-section");
		// Availability is a single state, rendered by renderAvailability()
		// from the gateway's own report. It starts at "checking": until
		// the first check answers, the panels show a neutral checking
		// notice rather than guessing. (Previously the panels rendered
		// in the available layout first and flipped to the busy banner
		// when the first check landed, so a single page view could show
		// the hotline number and then contradict itself with a busy
		// notice until the next refresh.)
		var availability = "checking";
		var availabilityEstimate = null;
		var assistantBusy = true;

		var initialCheckDone = false;

		// The two floating panels are mutually exclusive at every
		// viewport width (Andrew, Dec 22, 2026): opening the hotline
		// closes the chatbot, and opening the chatbot closes the
		// hotline. Clicking an open panel's own launcher still
		// closes that panel.

		function setPhoneOpen(open) {
			if (!phonePanel) return;
			phonePanel.hidden = !open;
			// The launcher never hides: the panel opens above the
			// launcher row, so this same button stays visible and
			// clicking it again closes the panel.
			phoneToggle.hidden = false;
			phoneToggle.setAttribute("aria-expanded", String(open));
			if (open) {
				setChatOpen(false, false);
				hideChatToast();
			}
		}

		function setChatOpen(open, shouldFocus) {
			if (!chatPanel) return;
			chatPanel.hidden = !open;
			// The launcher never hides (see setPhoneOpen): clicking
			// "Ask Van Ek" again closes the open chat.
			chatToggle.hidden = false;
			chatToggle.setAttribute("aria-expanded", String(open));
			try {
				localStorage.setItem(STORAGE_OPEN_KEY, String(open));
			} catch (e) {}
			if (open) {
				setPhoneOpen(false);
				messages.scrollTop = messages.scrollHeight;
				if (shouldFocus && !assistantBusy) {
					setTimeout(function () {
						try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
					}, 150);
				}
			}
		}

		phoneToggle.addEventListener("click", function () {
			setPhoneOpen(phonePanel.hidden);
		});

		phoneClose.addEventListener("click", function () {
			setPhoneOpen(false);
		});

		function hideChatToast() {
			toastWaiting = false;
			if (chatToast) chatToast.hidden = true;
		}

		function showChatToast() {
			if (chatToastMessage) chatToastMessage.textContent = availabilityMessage();
			if (chatToast) chatToast.hidden = false;
		}

		// Andrew, Dec 22, 2026: clicking "Ask Van Ek" must not open
		// the full chat window just to say Van Ek is checking/paused.
		// A small availability toast appears first; the full window
		// expands only when the gateway reports the PC/model is
		// actually available. While unavailable the toast stays
		// small with the honest reason, and polling expands it
		// automatically if Van Ek comes back while it is showing.
		async function requestChatOpen() {
			setPhoneOpen(false);
			toastWaiting = true;
			availability = "checking";
			renderAvailability();
			showChatToast();
			await checkAvailability();
			if (!toastWaiting) return;
			if (availability === "online") {
				hideChatToast();
				setChatOpen(true, true);
			} else {
				showChatToast();
			}
		}

		chatToggle.addEventListener("click", function () {
			if (!chatPanel.hidden) {
				setChatOpen(false, false);
			} else if (chatToast && !chatToast.hidden) {
				hideChatToast();
			} else {
				requestChatOpen();
			}
		});

		if (chatToastClose) {
			chatToastClose.addEventListener("click", hideChatToast);
		}

		chatClose.addEventListener("click", function () {
			setChatOpen(false, false);
		});

		if (phoneCopyBtn) {
			phoneCopyBtn.addEventListener("click", function () {
				try {
					navigator.clipboard.writeText("+19129153851").then(function () {
						phoneCopyBtn.textContent = "Copied! ✓";
						setTimeout(function () {
							phoneCopyBtn.textContent = "Copy Number 📋";
						}, 2000);
					});
				} catch (e) {
					phoneCopyBtn.textContent = "+1 (912) 915-3851";
				}
			});
		}

		function getSavedHistory() {
			try {
				var raw = localStorage.getItem(STORAGE_KEY);
				if (raw) {
					var parsed = JSON.parse(raw);
					if (Array.isArray(parsed) && parsed.length > 0) return parsed;
				}
			} catch (e) {}
			return null;
		}

		function saveHistory(list) {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
			} catch (e) {}
		}

		function recordMessage(text, role, isError) {
			var hist = getSavedHistory() || [{ role: "assistant", text: DEFAULT_WELCOME }];
			hist.push({ role: role, text: text, error: Boolean(isError) });
			saveHistory(hist);
		}

		function setOpen(open, shouldFocus) {
			setChatOpen(open, shouldFocus);
		}

		function availabilityMessage() {
			if (availability === "checking") {
				return "⏳ Checking whether Van Ek is available right now...";
			}
			if (availability === "training") {
				var text = "⏳ The PC is hard at work training a new model right now. Please check back later!";
				if (availabilityEstimate) {
					text += " Service is expected to resume around " + availabilityEstimate + ".";
				}
				return text;
			}
			if (availability === "offline") {
				return "⏳ The PC that hosts Van Ek is offline right now. Please check back later!";
			}
			if (availability === "vram") {
				return "⏳ Van Ek is paused while the PC's graphics memory is full with other work. This page checks automatically, and chat reopens on its own when space frees up.";
			}
			return "⏳ The PC is busy with other work right now, so Van Ek can't answer. Please check back later!";
		}

		function renderAvailability() {
			// The chat and hotline widgets stay visible at all times so
			// the features stay advertised. While the host PC cannot
			// serve, opening either widget shows the notice for the
			// actual situation (see availabilityMessage()), like a busy
			// signal, instead of the live assistant. The wording follows
			// the gateway's reported reason -- the widget never claims
			// "training" unless the gateway reports training.
			chatWrapper.hidden = false;
			phoneWrapper.hidden = false;
			assistantBusy = availability !== "online";
			var message = availabilityMessage();
			[chatBusy, phoneBusy].forEach(function (banner) {
				if (!banner) return;
				var line = banner.querySelector(".availability-message");
				if (line) line.textContent = message;
			});
			if (chatBusy) chatBusy.hidden = !assistantBusy;
			// Gated/busy: keep the conversation and composer visible
			// but disabled, with the busy notice above them. Polling
			// (checkAvailability) re-enables them automatically when
			// the gateway reports room again -- no refresh needed.
			if (messages) messages.hidden = false;
			if (form) form.hidden = false;
			if (input) {
				input.disabled = assistantBusy;
				input.placeholder = assistantBusy
					? "Van Ek is paused right now..."
					: "Ask about Andrew...";
			}
			var sendButton = form ? form.querySelector("button") : null;
			if (sendButton && !waiting) sendButton.disabled = assistantBusy;
			if (chatNote) chatNote.hidden = assistantBusy;
			if (phoneBusy) phoneBusy.hidden = !assistantBusy;
			if (phoneBanner) phoneBanner.hidden = assistantBusy;
			if (phoneTutorial) phoneTutorial.hidden = assistantBusy;
			if (toastWaiting && chatToast && !chatToast.hidden) {
				if (availability === "online") {
					hideChatToast();
					setChatOpen(true, true);
				} else if (chatToastMessage) {
					chatToastMessage.textContent = message;
				}
			}
		}

		async function checkAvailability() {
			try {
				var response = await fetch(statusUrl, { cache: "no-store" });
				var data = (await response.json()) || {};
				if (response.ok && data.status === "online") {
					availability = "online";
				} else if (data.status === "busy" && data.reason === "training") {
					availability = "training";
				} else if (data.status === "busy" && (data.reason === "vram-overflow" || data.reason === "cold-load-headroom" || data.reason === "gpu-busy")) {
					availability = "vram";
				} else if (data.status === "busy") {
					availability = "busy";
				} else {
					availability = "offline";
				}
				availabilityEstimate = typeof data.resume_estimate === "string" ? data.resume_estimate : null;
			} catch (error) {
				availability = "offline";
				availabilityEstimate = null;
			} finally {
				renderAvailability();
				if (!initialCheckDone && !assistantBusy) {
					var wasOpen = false;
					try {
						wasOpen = localStorage.getItem(STORAGE_OPEN_KEY) === "true";
					} catch (e) {}
					if (wasOpen) setChatOpen(true, false);
				}
				initialCheckDone = true;
			}
		}

		function replyParagraphs(text) {
			return String(text).replace(/\r\n?/g, "\n").trim().split(/\n\s*\n/).flatMap(function (block) {
				if (block.includes("\n") || block.length < 240 || !window.Intl || !Intl.Segmenter) return [block];
				var segments = Array.from(new Intl.Segmenter("en", { granularity: "sentence" }).segment(block), function (part) { return part.segment; });
				var paragraphs = [], group = "", count = 0;
				segments.forEach(function (sentence) {
					group += sentence;
					count++;
					if (count >= 2 || group.length >= 280) {
						paragraphs.push(group.trim()); group = ""; count = 0;
					}
				});
				if (group.trim()) paragraphs.push(group.trim());
				return paragraphs;
			});
		}

		// Andrew, Dec 25, 2026: when an answer points visitors at his
		// pages ("Explore his Resume, Skills, Projects, About, and
		// Contact pages..."), those page names become real links with
		// raised superscript markers numbered 1, 2, 3... per message.
		// Scoped to that Explore context so ordinary mentions of e.g.
		// "about" or "projects" in other answers stay plain text.
		var CHAT_PAGE_LINKS = {
			Resume: "resume.html",
			Skills: "job.html",
			Projects: "projects.html",
			About: "about.html",
			Contact: "contact.html"
		};
		function appendChatParagraph(part, paragraph, linkState) {
			if (!/explore his/i.test(paragraph)) {
				part.textContent = paragraph;
				return;
			}
			var pattern = /\b(Resume|Skills|Projects|About|Contact)\b/g;
			var last = 0, match;
			while ((match = pattern.exec(paragraph)) !== null) {
				if (match.index > last) {
					part.appendChild(document.createTextNode(paragraph.slice(last, match.index)));
				}
				linkState.count += 1;
				var link = document.createElement("a");
				link.className = "chat-page-link";
				link.href = CHAT_PAGE_LINKS[match[1]];
				link.appendChild(document.createTextNode(match[1]));
				var marker = document.createElement("sup");
				marker.className = "chat-page-link-marker";
				marker.textContent = String(linkState.count);
				link.appendChild(marker);
				part.appendChild(link);
				last = match.index + match[1].length;
			}
			if (last < paragraph.length) {
				part.appendChild(document.createTextNode(paragraph.slice(last)));
			}
			if (last === 0) part.textContent = paragraph;
		}

		function renderMessage(message, text, role, isPending) {
			message.replaceChildren();
			var sender = document.createElement("div");
			sender.className = "chat-sender";
			sender.textContent = role === "user" ? "You" : "Van Ek";
			message.appendChild(sender);

			var content = document.createElement("div");
			content.className = "chat-content";

			if (isPending) {
				var thinking = document.createElement("div");
				thinking.className = "chat-thinking";
				thinking.innerHTML = '<span class="chat-thinking-label">Van Ek is thinking</span><span class="chat-dots" aria-hidden="true"><span class="chat-dot"></span><span class="chat-dot"></span><span class="chat-dot"></span></span>';
				content.appendChild(thinking);
			} else if (role !== "assistant") {
				content.textContent = text;
			} else {
				var linkState = { count: 0 };
				replyParagraphs(text).forEach(function (paragraph) {
					var part = document.createElement("p");
					part.className = "chat-paragraph";
					appendChatParagraph(part, paragraph, linkState);
					content.appendChild(part);
				});
			}
			message.appendChild(content);
		}

		function addMessage(text, role, isPending) {
			var message = document.createElement("div");
			message.className = "chat-message chat-" + role;
			renderMessage(message, text, role, isPending);
			messages.appendChild(message);
			messages.scrollTop = messages.scrollHeight;
			return message;
		}

		function renderHistory() {
			messages.replaceChildren();
			var hist = getSavedHistory();
			if (!hist || hist.length === 0) {
				addMessage(DEFAULT_WELCOME, "assistant", false);
			} else {
				hist.forEach(function (item) {
					var m = addMessage(item.text, item.role, false);
					if (item.error) m.classList.add("chat-error");
				});
			}
			messages.scrollTop = messages.scrollHeight;
		}

		function resizeInput() {
			input.style.height = "auto";
			var newHeight = Math.min(input.scrollHeight, 140);
			input.style.height = newHeight + "px";
			input.style.overflowY = input.scrollHeight > 140 ? "auto" : "hidden";
		}
		input.addEventListener("input", resizeInput);
		input.addEventListener("keydown", function (event) {
			if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
				event.preventDefault();
				form.requestSubmit();
			}
		});

		clear.addEventListener("click", function () {
			try {
				localStorage.removeItem(STORAGE_KEY);
			} catch (e) {}
			renderHistory();
			input.focus();
		});

		async function processPrompt(text, existingPendingEl) {
			waiting = true;
			form.querySelector("button").disabled = true;
			var pending = existingPendingEl || addMessage("", "assistant", true);

			try {
				var response = await fetch(apiUrl, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ message: text })
				});
				var data = await response.json();
				if (!response.ok) {
					if (response.status === 503) checkAvailability();
					throw new Error(data.error || "The assistant is unavailable.");
				}
				renderMessage(pending, data.reply, "assistant", false);
				recordMessage(data.reply, "assistant", false);
				try { localStorage.removeItem(STORAGE_PENDING_KEY); } catch (e) {}
			} catch (error) {
				var errMsg = error.message || "The local assistant is temporarily offline.";
				renderMessage(pending, errMsg, "assistant", false);
				pending.classList.add("chat-error");
				recordMessage(errMsg, "assistant", true);
				try { localStorage.removeItem(STORAGE_PENDING_KEY); } catch (e) {}
			} finally {
				waiting = false;
				form.querySelector("button").disabled = assistantBusy;
				if (!assistantBusy) input.focus();
				messages.scrollTop = messages.scrollHeight;
			}
		}

		form.addEventListener("submit", async function (event) {
			event.preventDefault();
			if (waiting || assistantBusy) return;
			var text = input.value.trim();
			if (!text) return;

			addMessage(text, "user");
			recordMessage(text, "user", false);
			input.value = "";
			resizeInput();
			try {
				localStorage.setItem(STORAGE_PENDING_KEY, JSON.stringify({ prompt: text, at: Date.now() }));
			} catch (e) {}
			await processPrompt(text);
		});

		function checkPendingPrompt() {
			try {
				var raw = localStorage.getItem(STORAGE_PENDING_KEY);
				if (!raw) return;
				var item = JSON.parse(raw);
				if (item && item.prompt && (Date.now() - item.at < 90000)) {
					setOpen(true, false);
					var hist = getSavedHistory() || [];
					var last = hist[hist.length - 1];
					if (!last || last.role !== "assistant") {
						var pending = addMessage("", "assistant", true);
						processPrompt(item.prompt, pending);
					} else {
						localStorage.removeItem(STORAGE_PENDING_KEY);
					}
				} else {
					localStorage.removeItem(STORAGE_PENDING_KEY);
				}
			} catch (e) {}
		}

		renderHistory();
		checkPendingPrompt();
		renderAvailability();
		// Poll for availability: every 10 seconds while gated/busy so
		// the chat reopens promptly on its own, every 30 seconds while
		// available.
		(function pollAvailability() {
			checkAvailability().then(function () {
				window.setTimeout(pollAvailability, assistantBusy ? 10000 : 30000);
			});
		})();
	}

	function initHomeTelemetry() {
		var tokenEl = document.getElementById("stat-tokens");
		var promptEl = document.getElementById("stat-prompts");
		var trafficEl = document.getElementById("stat-traffic");
		var boincEl = document.getElementById("stat-boinc");
		var chatBtn = document.getElementById("telemetry-open-chat");
		if (!tokenEl && !promptEl && !trafficEl && !boincEl && !chatBtn) return;

		if (chatBtn) {
			chatBtn.addEventListener("click", function (e) {
				if (chatBtn.disabled) return;
				e.preventDefault();
				var toggle = document.querySelector(".portfolio-chat-toggle");
				var panel = document.querySelector(".portfolio-chat-panel");
				var input = document.getElementById("portfolio-chat-input");
				var wrapper = document.querySelector(".portfolio-chat");

				if (wrapper) wrapper.hidden = false;
				if (panel) panel.hidden = false;
				if (toggle) {
					toggle.hidden = true;
					toggle.setAttribute("aria-expanded", "true");
				}
				try { localStorage.setItem("nemo_chat_open", "true"); } catch (err) {}
				if (input) {
					setTimeout(function () {
						try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
					}, 150);
				}
			});
		}

		async function refreshStats() {
			try {
				var res = await fetch(statusUrl, { cache: "no-store" });
				if (res.ok) {
					var data = await res.json();
					if (chatBtn) {
						chatBtn.disabled = false;
						chatBtn.textContent = "Chat with Van Ek →";
						chatBtn.style.opacity = "";
						chatBtn.style.cursor = "";
					}
					if (data.chat) {
						if (promptEl && typeof data.chat.requests === "number") {
							promptEl.textContent = (118 + data.chat.requests).toLocaleString();
						}
						if (tokenEl && typeof data.chat.last_tokens_per_second === "number") {
							var sub = document.getElementById("stat-tokens-sub");
							if (sub) sub.textContent = data.chat.last_tokens_per_second + " tok/s · Local GPU";
						}
					}
				} else {
					if (chatBtn) {
						chatBtn.disabled = true;
						chatBtn.textContent = "AI Node Busy · Training";
						chatBtn.style.opacity = "0.55";
						chatBtn.style.cursor = "not-allowed";
					}
				}
			} catch (e) {
				if (chatBtn) {
					chatBtn.disabled = true;
					chatBtn.textContent = "AI Node Offline";
					chatBtn.style.opacity = "0.55";
					chatBtn.style.cursor = "not-allowed";
				}
			}

			try {
				var nucRes = await fetch("https://nucwol3-ssd.taile72a68.ts.net/website-chat/nuc-stats", { cache: "no-store" });
				if (nucRes.ok) {
					var nucData = await nucRes.json();
					if (nucData.nuc && trafficEl && typeof nucData.nuc.uptime_seconds === "number") {
						var days = Math.floor(nucData.nuc.uptime_seconds / 86400);
						var subTraffic = document.getElementById("stat-traffic-sub");
						if (subTraffic) subTraffic.textContent = days + "d uptime · Alpine edge relay";
					}
				}
			} catch (e) {}
		}

		refreshStats();
		window.setInterval(refreshStats, 30000);
	}

	var TECH_ANALOGIES = {
		"training-bias": {title: "Training-data bias", analogy: "An apprentice who practices only one type of repair may struggle when a different job arrives.", techFact: "Unrepresentative examples, problematic labels, objectives, or deployment choices can produce systematically different errors across groups. The effect must be measured; it is not inevitable for every unfamiliar example."},
		"word-embeddings": {title: "Embeddings", analogy: "A catalog places related books near one another so they are easier to compare.", techFact: "Embeddings encode items as numeric vectors. Nearby vectors can reflect learned relationships, but similarity is not proof of truth, identity, or fairness."},
		"disparate-impact": {title: "Selection-rate differences", analogy: "Two queues may use the same rule yet let very different proportions through. Count both proportions before drawing a conclusion.", techFact: "A selection-rate ratio compares group selection rates, not individual scores. A four-fifths screening rule is context-dependent and is not a universal legal or fairness verdict."},
		"equal-opportunity-diff": {title: "Qualified-applicant selection gap", analogy: "Of the qualified people in each queue, what fraction was admitted? Compare those fractions.", techFact: "The gap compares true positive rates across groups. It does not compare individual qualifications or settle every fairness concern."},
		"smote-resampling": {title: "SMOTE oversampling", analogy: "When one category has few practice examples, a method can interpolate additional examples between nearby existing records.", techFact: "SMOTE synthesizes minority-class training samples in feature space. A minority class is not necessarily a demographic group; synthetic examples can be poor and fairness is not guaranteed."},
		"decision-threshold": {title: "Decision cutoff", analogy: "Lowering an exam pass mark passes more students; raising it passes fewer. You still need to check which decisions are wrong.", techFact: "A cutoff turns a score into a decision. Changing it can trade false positives against false negatives without improving the score model itself."},
		"demographic-parity": {title: "Equal selection rates", analogy: "Compare the percentage admitted from each queue, rather than simply admitting the same number from queues of different sizes.", techFact: "Demographic parity concerns equal selection rates across groups. It is one fairness criterion and may conflict with other goals or ignore differences in error costs."},
		"nullspace-debiasing": {title: "Representation projection", analogy: "Removing one visible clue from an application does not remove every other clue that might reveal the same information.", techFact: "Projection can reduce a specified linear association in an embedding. It does not guarantee removal of all demographic information or preservation of all useful meaning."},
				"websocket-keepalive": {
			title: "WebSocket Keepalive Ping-Pong Heartbeat",
			analogy: "A busy bank teller shouting 'Are you still in line?' every 20 seconds while you are heads-down filling out a detailed deposit slip. If you are too focused on writing and do not shout back 'Yes, still here!' in time, the teller assumes you walked out, shreds your ticket, and calls the next customer. Having a dedicated listener thread is like having an assistant standing right next to you who instantly shouts 'Still here!' the moment the teller asks, so you never lose your place.",
			techFact: "RFC 6455 requires clients to reply to server Ping control frames (opcode 0x9) with matching Pong frames (opcode 0xA). If unanswered within the server timeout, the connection is forcefully severed with keepalive ping timeout."
		},
		"hashing-accuracy": {
			title: "Cryptographic Hashing Accuracy & Stale Shares",
			analogy: "A student solving a math test where every single equation is answered 100% correctly, but the classroom clock runs 5 minutes fast. Even though every answer is mathematically flawless, the proctor marks 40% of the exam papers as disqualified simply because the bell rang before the paper hit the turn-in basket.",
			techFact: "Mining pools only credit shares returned before the job expiration or socket timeout. Delayed submissions result in stale or rejected shares even if the computed mathematical nonce is completely valid."
		},
		"single-core-starvation": {title: "A blocked application thread", analogy: "A clerk who never pauses a long calculation cannot respond to the next customer in the same queue.", techFact: "A long task on a browser main thread can delay its UI and callbacks on any CPU. This is different from claiming that a single-core operating system cannot schedule other processes."},
		"event-loop-yielding": {title: "Letting the browser handle other work", analogy: "A clerk handles a few items, then checks the next queue before continuing.", techFact: "Splitting long JavaScript work into scheduled chunks can give the browser chances to process UI tasks. Web Workers are another option; timer delays are not strict timing guarantees."},
		"reverse-proxy-gateway": {
			title: "Reverse Proxy Bridge",
			analogy: "A multilingual hotel concierge standing between a vintage traveler who only writes letters with fountain pens in 19th-century Latin, and a modern airport check-in desk that only scans encrypted digital boarding passes on smartphones. The concierge takes the handwritten letter, stamps it with the hotel's certified seal, sends an official wire dispatch to the airline, and hands the traveler their confirmed paper boarding pass.",
			techFact: "A reverse proxy accepts connections from internal or legacy clients, handles TLS termination, authentication, or protocol translation, and forwards requests to modern upstream servers."
		},
		"kolka-difficulty": {
			title: "Kolka Difficulty Balancing",
			analogy: "A community Pinewood Derby race where inspectors weigh each wooden car before it hits the track. If an adult enters a car with a hidden rocket engine, the judges make them pull a miniature 50-pound iron sled so that the 8-year-old kids with regular wooden cars still have a completely fair and fun chance to compete.",
			techFact: "Duino-Coin's Kolka reward system dynamically adjusts mining difficulty and reward multipliers based on device performance and submission speed to prevent high-powered machines from crowding out low-power microcontrollers."
		},
"duino-mining": {
			title: "Duino-Coin (Micro-Scale Hardware Mining)",
			analogy: "A group of friends earning tiny copper pennies by solving mini crossword puzzles on cheap pocket notepads, rather than needing an entire factory of industrial laser printers to print currency.",
			techFact: "An accessible, low-power cryptocurrency designed to be mined on microcontrollers, vintage smartphones, and mobile devices using lightweight SHA-1 algorithms without heavy electrical draw."
		},
		"diskless-ram": {title: "A RAM-backed operating system", analogy: "Working on a whiteboard reduces notebook writes, but unsaved changes disappear when the board is wiped.", techFact: "A RAM overlay can reduce disk writes and keep volatile runtime data in memory. Boot media, saved persistence, power loss, and other storage can still fail."},

		"cache-archive": {
			title: "Cache Archives & Temporary Clutter",
			analogy: "Buying groceries and saving every single brown paper grocery bag and plastic takeout container in your kitchen cabinet 'just in case'—eventually, the cabinets are bursting and you have no room for actual food.",
			techFact: "Programs save temporary installer files, download caches, and crash logs to speed up repeated tasks. Over months, these hidden archives quietly hoard tens of gigabytes of your primary drive until manually cleared out."
		},
		"dot-local-domain": {
			title: ".local Domain (Multicast Network Discovery)",
			analogy: "Calling out someone's nickname across the dinner table to pass the salt, instead of hiring a postal carrier to drive an envelope across town and back.",
			techFact: "The .local top-level domain uses Multicast DNS (mDNS) to discover devices directly on your physical home Wi-Fi without needing an external public DNS server or domain registrar."
		},
		"doh-private-relay": {
			title: "Apple DoH & iCloud Private Relay",
			analogy: "Writing a note to your next-door neighbor, but handing it to an armored courier who drives it 50 miles away to a private post office before bringing it right back to your street—keeping your local neighborhood mailman completely out of the loop.",
			techFact: "DNS-over-HTTPS (DoH) and Apple's Private Relay encrypt domain lookups and route them through Apple proxy relays. While great for privacy on public Wi-Fi, it unintentionally bypasses local home network DNS servers like AdGuard Home."
		},
		"homelab-silicon": {
			title: "Local Silicon vs. Cloud Renting",
			analogy: "Baking fresh bread in your own kitchen oven with your own flour and pans, rather than ordering delivery slices from an industrial bakery across the country.",
			techFact: "Computer processors (CPUs, GPUs, and Apple M-series chips) are manufactured out of etched semiconductor silicon wafers. 'Running on local silicon' means computing directly on physical hardware in your room rather than renting someone else's server in the cloud."
		},
		"ptm7950": {
			title: "Honeywell PTM7950 Phase-Change Material",
			analogy: "A chilled butter pad that stays solid and neat on your plate while you slice it, but melts into smooth liquid the second it touches hot toast to fill every single nook and cranny.",
			techFact: "PTM7950 is an advanced polymer phase-change material that transitions from solid to liquid at 45°C. It creates flawless thermal contact between a hot processor and a copper heatsink without pumping out, leaking, or drying out over time."
		},
		"photo-profile": {"title": "Automatic photo settings", "analogy": "Like a camera preset matched to the film you loaded: turning every dial up can make the picture look worse.", "techFact": "This installed Realistic Vision Hyper model is designed for low guidance and few sampling steps. The fixed profile uses CFG 2, six steps, DPM++ 2M SDE, and Karras scheduling."},
		"live-network-speed": {"title": "Live upload and download speed", "analogy": "A speedometer for the traffic flowing right now, rather than a test of how fast the road could go.", "techFact": "Mbps means megabits per second: eight megabits equal one megabyte. This monitor measures current traffic on the default internet interface. Idle readings can be near zero even on a fast connection."},
		"memory-temperature": {"title": "Memory-proximity temperature", "analogy": "A thermometer near the memory chips, giving a useful nearby reading rather than pretending every RAM module has its own probe.", "techFact": "This machine exposes the Apple SMC TM0P memory-proximity sensor. The panel converts its Celsius reading to Fahrenheit."},
		"ram-swap-usage": {"title": "Combined RAM and swap usage", "analogy": "The space used on your desk plus the overflow drawer underneath it.", "techFact": "The panel combines physical memory and swap capacity, subtracting available RAM and free swap to estimate the total actively occupied space."},
		"browser-crash": {"title": "Browser startup crash", "analogy": "The browser trips while opening its front door, before it can show a usable window.", "techFact": "SIGSEGV is a segmentation fault: the process accessed memory it was not allowed to use. Repeated startup faults can come from a software regression or an incompatible graphics/system library."},
		"fixed-resolution": {"title": "Fixed image resolution", "analogy": "Using one reliable wallpaper template every time instead of re-measuring the canvas before each painting.", "techFact": "1920×1080 is a 16:9 Full HD output. Locking the dimensions removes a repeated choice from the generator interface and backend."},
		"browser-session": {"title": "Keeping the browser independent", "analogy": "Putting the browser on its own power switch, so turning off the image generator does not switch off the browser too.", "techFact": "The launcher starts the browser with setsid in a separate process session. Ctrl+C reaches the terminal process group and stops the model server without signaling the detached browser."},
		"homebrew": {"title": "Homebrew on Linux", "analogy": "Another app shelf with its own update button, alongside the apps managed by Debian.", "techFact": "Homebrew is a package manager. This Linux installation belongs to the brew account and is updated separately from Debian packages."},
		"usb-persistence": {"title": "Saving Slax changes to USB", "analogy": "Saving the document and waiting for the USB activity to finish before walking away.", "techFact": "Slax stores these changes in its USB-backed persistent filesystem. Flushing asks the operating system to write pending data to storage; it does not replace a reboot verification."},
		"gigabit-ethernet": {title: "Gigabit Ethernet", analogy: "A dedicated road avoids sharing the airwaves, but its actual speed still depends on the endpoints and traffic.", techFact: "Gigabit Ethernet has a nominal 1 Gbit/s link rate. Useful throughput and latency depend on hardware, protocol overhead, cabling, congestion, and the rest of the path."},
				"encrypted-mesh": {title: "An encrypted device network", analogy: "A sealed delivery protects the contents in transit; it does not secure a compromised sender or recipient.", techFact: "Authenticated encrypted links protect traffic between configured devices. Access policies, endpoint security, and application trust still matter."},
		"confusion-matrix": {
			title: "Confusion Matrix (Decision Tally Sheet)",
			analogy: "Like an automated optical quality-control scanner inspecting smartphones on an assembly line: it doesn't just grade whether the camera was 'right or wrong', it breaks down every single decision into four specific piles—catching real cracked screens before shipping (True Positives), waving through flawless phones to packaging (True Negatives), sounding false alarms on a harmless speck of dust (False Positives), and loose buttons that accidentally slipped past (False Negatives).",
			techFact: "A 2x2 contingency table tabulating True Positives (TP), False Positives (FP), True Negatives (TN), and False Negatives (FN) to expose classification blindspots."
		},
		"precision-score": {title: "Precision", analogy: "Of the alarms raised, how many were real cases?", techFact: "Precision is TP/(TP+FP), when that denominator is nonzero. A high value is not a guarantee that an individual prediction is correct."},
		"recall-score": {title: "Recall", analogy: "Of all the real cases, how many were found?", techFact: "Recall is TP/(TP+FN), when defined. It says nothing by itself about the number of false alarms."},
		"specificity-score": {
			title: "Specificity (The 'Calm Guard Dog' Score)",
			analogy: "Like a well-trained guard dog: out of all the harmless neighborhood mail carriers who walk past the house, how good is the dog at staying calm and NOT barking? High specificity means low false alarms.",
			techFact: "TN / (TN + FP). The True Negative Rate (TNR), evaluating how effectively a classifier avoids incorrectly flagging negative instances."
		},
		"f1-score": {title: "Precision/recall harmonic mean", analogy: "A detector should both find real cases and avoid sounding too many false alarms. One score can summarize those two rates.", techFact: "F1 is 2PR/(P+R) when defined. It ignores true negatives, does not directly measure sample size or fairness, and is not universally the best metric."},
		"mcc-score": {title: "Matthews correlation coefficient", analogy: "A report card can consider all four kinds of classification outcome instead of only the most common answer.", techFact: "MCC summarizes correlation between binary labels and predictions using the confusion matrix. Its range is -1 to 1 when defined; implementation conventions handle degenerate cases."},
		"shannon-entropy": {title: "Binary outcome-balance entropy", analogy: "A bag with equal red and blue tokens has a balanced mix. An alternating red-blue arrangement can still be completely predictable.", techFact: "This page calculates H(p) from the proportion of heads and tails. It ranges from 0 to 1 bit and ignores order, so a value of 1 does not prove independence or randomness."},
		"bce-loss": {
			title: "Binary Cross-Entropy Loss (The 'Shock & Penalty' Score)",
			analogy: "Like betting money with your friends: if you bet $100 with supreme confidence that a coin will land Heads, and it lands Tails, you lose your shirt (huge loss penalty). But if you say 'I think it might be Heads, but I'm only 52% sure', the penalty for missing is gentle. Loss measures how shocked and punished the AI is when its predictions miss reality.",
			techFact: "L = - [y * log(yHat) + (1-y) * log(1 - yHat)]. The foundational logarithmic loss function for training binary classification neural networks."
		},
		"snr-db": {title: "Signal-to-noise power ratio", analogy: "Compare music power with static power. Equal powers correspond to 0 dB; that is not the point at which all music disappears.", techFact: "Power SNR is 10 log10(signal power / noise power). Binary label-flip percentages do not, by themselves, establish an audio power SNR."},
		"empirical-win-rate": {
			title: "Empirical Win-Rate (Actual Track Record)",
			analogy: "Like a baseball hitter's batting average in real regular-season games versus their theoretical batting average in batting cages. Rather than guessing based on theory, empirical win-rate tallies the exact percentage of coin flips the AI actually predicted correctly during live interactive tosses.",
			techFact: "The observed ratio of successful classifications to total trials: Win Rate = (True Positives + True Negatives) / Total Flips. Measures real-world model accuracy against the 50.0% null hypothesis baseline."
		},
		"noise-injected": {title: "Label corruption", analogy: "Some answer labels in a practice sheet are deliberately flipped, while the original questions remain unchanged.", techFact: "A label-flip rate describes a specified data corruption process. It is not a physical measurement of sensor or audio noise."},
		"noise-perturbation": {title: "A defined noise experiment", analogy: "Stress-testing a bridge is useful only if you say which load was applied and what was measured.", techFact: "A noise experiment must state what changes, at what rate, and how performance is evaluated. It does not prove robustness outside that tested process."},
		"tailscale": {
			title: "Tailscale Mesh VPN",
			analogy: "An encrypted walkie-talkie channel that lets all your personal devices talk directly to each other from anywhere in the world as if they were sitting in the same living room—without needing to leave your front door unlocked or open holes in your home router.",
			techFact: "A zero-config peer-to-peer overlay network built on WireGuard that securely links devices across NATs and firewalls."
		},
		"wake-on-lan": {
			title: "Wake-on-LAN (WoL)",
			analogy: "Tossing a small pebble at your friend's bedroom window at night to wake them up only when you need them, saving electricity instead of keeping them standing outside with the lights on 24/7.",
			techFact: "A network broadcast packet containing a 'magic packet' (target MAC address) that prompts a sleeping motherboard to power up remotely."
		},
		"unmanaged-switch": {
			title: "Unmanaged Network Switch",
			analogy: "A heavy-duty power strip, but for internet cables instead of power plugs. You plug one internet cord into the wall, and suddenly you have 5 or 8 fast wired jacks to plug servers and PCs into—with zero setup or menus needed.",
			techFact: "A plug-and-play Layer-2 hardware device that inspects MAC addresses to direct network frames between local ports at full wire speed."
		},
		"subnet-router": {
			title: "Subnet Router",
			analogy: "A designated concierge standing at the entrance of a private apartment building. Once you call the concierge on your secure phone line, they can walk over and deliver messages to any apartment down the hallway that doesn't have an outside mailbox.",
			techFact: "A designated gateway device on a VPN that exposes an entire physical local subnet (like 192.168.0.0/24) to remote nodes without installing VPN clients on each peripheral."
		},
		"boinc": {
			title: "BOINC Distributed Science",
			analogy: "A 10-million-piece puzzle. Instead of one scientist sitting in a lab trying to assemble it alone over 50 years, thousands of volunteers worldwide each solve 5 puzzle pieces in the background while their computers are sitting idle.",
			techFact: "An open-source grid computing framework that harnesses idle CPU and GPU compute cycles from volunteer computers globally to analyze scientific datasets (like pulsar gamma rays)."
		},
		"geysermc": {
			title: "GeyserMC Protocol Bridge",
			analogy: "An instantaneous real-time translator sitting between a Spanish speaker (Bedrock edition on phones and tablets) and an English speaker (Java edition on PCs), letting them play together in the same world as if they spoke the same language.",
			techFact: "A proxy bridge translating Minecraft Bedrock UDP packets (RakNet gaming protocol) into Minecraft Java TCP packets on the fly."
		},
		"stft": {
			title: "Short-time Fourier transform",
			analogy: "Take overlapping snapshots of a changing sound to see which frequencies are present over time.",
			techFact: "The STFT computes frequency content in overlapping time windows. Window size and overlap trade time resolution against frequency resolution; it does not directly identify exact instruments or musical notes."
		},
		"ram-disk": {
			title: "RAM disk",
			analogy: "A work surface that is quick to reach, but must be copied to durable storage before power disappears.",
			techFact: "A filesystem backed by RAM. Its speed depends on hardware and workload; contents are normally lost on shutdown or power loss."
		},
		"reverse-proxy": {
			title: "Reverse Proxy Gateway",
			analogy: "A security receptionist in the lobby of a high-rise. Visitors tell the receptionist what they need, the receptionist walks to the back office, gets the answer from the staff, and hands it back—keeping the private offices safe and locked.",
			techFact: "An intermediary server that receives external requests, terminates SSL, enforces security policies, and routes traffic to backend applications."
		},
		"cat6": {
			title: "Cat6 Ethernet Cabling",
			analogy: "A thick, well-insulated copper pipe with internal plastic dividers that prevent wires from talking over each other (crosstalk), allowing clean high-speed traffic even when running right alongside electrical cords.",
			techFact: "Twisted-pair cabling rated up to 250 MHz frequency and 10 Gbps speeds with tighter twists and physical spline separation to minimize electromagnetic crosstalk."
		},
		"cat5e": {
			title: "Cat5e Ethernet Cabling",
			analogy: "A reliable two-lane paved road that comfortably handles 60 mph traffic for everyday driving over reasonable distances, perfect for standard peripherals and accessories.",
			techFact: "Enhanced Category 5 twisted-pair cable rated up to 100 MHz, reliably delivering 1 Gbps Ethernet up to 100 meters."
		},
		"vanek": {
			title: "VanEk-1.5B, Andrew's Local AI Model",
			analogy: "Like a shop assistant Andrew trained himself on his own notes: it lives on his own PC, knows his portfolio by heart, and answers without calling an outside service.",
			techFact: "VanEk-1.5B is Andrew's own 1.5-billion-parameter fine-tune, served locally from his Windows PC through LM Studio; it powers the Ask Van Ek website chat and visitor voice calls. It is not NVIDIA Nemotron."
		},
		"quantization": {title: "Reduced-precision model weights", analogy: "Packing measurements into fewer digits saves space, but can lose information.", techFact: "Quantization can reduce memory and sometimes improve execution speed. Its quality and speed effects must be measured for the model, format, hardware, and task."},
		"openrc": {
			title: "OpenRC Service Manager",
			analogy: "The pre-flight checklist and flight control system on an airplane. The moment you turn the key, it boots up all engines and sensors in the exact correct sequence, and immediately restarts any system that ever hiccups.",
			techFact: "A lightweight, dependency-based init system used by Linux distributions like Alpine to manage background daemons, boot services, and runlevels."
		},
		"musl": {
			title: "Musl libc vs Glibc",
			analogy: "A minimalist hiking multitool that has only the essential screwdrivers and blades you actually need, weighing 2 ounces, compared to a giant 50-pound mechanic's toolbox with every specialty socket ever made.",
			techFact: "A compact, clean C standard library standard in Alpine Linux, prioritizing simplicity, lightweight memory usage, and security over legacy binary bloat."
		},
		"jailbreak": {
			title: "Jailbreaking (iOS / Devices)",
			analogy: "Getting the master key to your own house after the previous owner told you that you were only allowed to enter the living room and were forbidden from painting the walls.",
			techFact: "Exploiting security flaws in a closed operating system kernel to disable mandatory code signing and sandbox restrictions, granting root administrative access."
		},
		"plc-hmi": {
			title: "Industrial Automation (PLC & HMI)",
			analogy: "An automated car's engine computer and steering wheel. The PLC is the rugged computer under the hood making split-second decisions (like firing fuel injectors), while the HMI is the touchscreen dashboard allowing the human driver to tap buttons and see speed.",
			techFact: "Programmable Logic Controllers (hard real-time industrial microcomputers) coupled with Human-Machine Interfaces (operator touchscreens and SCADA visual controls)."
		},
		"vnc": {
			title: "Virtual Network Computing (VNC)",
			analogy: "A secure, private live video feed of your home TV screen paired with an invisible wireless mouse that lets you control your living room computer while sitting at a diner three towns over.",
			techFact: "A graphical desktop-sharing system based on the Remote Framebuffer (RFB) protocol to transmit display updates, keyboard strokes, and mouse clicks across a network."
		},
		"docker": {
			title: "Docker Containerization",
			analogy: "Standardized steel shipping containers. Everything an application needs to run (code, libraries, configuration) is sealed inside the container, so it can be dropped onto any computer in the world and run exactly the same.",
			techFact: "OS-level virtualization using Linux cgroups and namespaces to isolate processes and their dependencies into immutable software images."
		},
		"socat": {
			title: "Socat Bidirectional Relay",
			analogy: "A heavy-duty brass pipe fitting connecting two water hoses together across a fence, allowing water to flow freely back and forth between two properties without anyone having to rebuild the plumbing.",
			techFact: "A versatile command-line utility that creates two bidirectional byte streams and transfers data between sockets, ports, or files."
		},
		"playit": {
			title: "Playit.gg Zero-Config Tunnel",
			analogy: "A secure private shipping tunnel under the mountain that delivers your game packets directly to your friends anywhere on Earth, without you having to knock holes through your home's security fence.",
			techFact: "A global tunnel agent establishing outbound encrypted connections to anycast edge proxies, forwarding public game traffic to internal LAN IP addresses without router port-forwarding."
		},
		"uefi-db": {
			title: "UEFI Signature Database Update",
			analogy: "Like updating the security guard's badge scanner at the front gate so newer trusted operating systems can pass through safely, without having to change the locks or shut down the building.",
			techFact: "An update to the UEFI Signature Database ('db') stored in non-volatile motherboard NVRAM, allowing newer cryptographically signed bootloaders and Option ROMs to be verified during Secure Boot."
		},
		"staging-updates": {
			title: "Staging Updates Without Rebooting",
			analogy: "Like delivery boxes placed right by your doorway the night before: they are unpacked and ready to go into the rooms whenever you next decide to walk through the door, without forcing you to pause what you're doing right now.",
			techFact: "Firmware and software updates are downloaded and written to non-volatile staging memory or disk locations, ready to take effect on the next system restart without causing immediate downtime."
		},
		"apk-package-manager": {
			title: "Alpine Package Manager (apk)",
			analogy: "A lightning-fast pit crew that swaps out worn or outdated parts (like graphics drivers or security certificates) with fresh replacements in seconds while keeping the car's engine running.",
			techFact: "Alpine Linux's package manager (apk) downloads, verifies cryptographic checksums, and installs pre-compiled binary packages and libraries while preserving existing system configuration files."
		},
		"webassembly": {
			title: "WebAssembly (WASM)",
			analogy: "Think of standard JavaScript like an interpreter reading a foreign book out loud sentence by sentence, while WebAssembly is like having the book pre-printed in machine code that your computer's CPU reads and executes directly at near-instant, lightning speed.",
			techFact: "A low-level binary code format (WASM) executed by modern web browsers in a sandboxed runtime at near-native speed, allowing heavy C, C++, and C# game engines to run on the web."
		},
		"cors-protocol": {
			title: "Cross-Origin Security & Protocol Boundaries (CORS)",
			analogy: "A strict security guard at an office building with a strict clipboard. If a web page asks to pull raw binary data directly off your hard drive (file://), the guard blocks it on the spot unless the request comes through an official HTTP front door with verified credentials.",
			techFact: "A browser security boundary preventing client-side scripts from streaming binary assets across different origins or the local file:// protocol without a valid HTTP server response."
		},
		"content-encoding": {
			title: "HTTP Content-Encoding (Brotli & Gzip)",
			analogy: "Receiving a vacuum-sealed travel bag in the mail. If the box has a prominent label saying 'Vacuum Packed' (the Content-Encoding header), you know to open the valve to expand it. Without that label, you try to read the wrinkled, compressed lump as-is and it makes zero sense.",
			techFact: "An HTTP response header informing the browser that a payload was compressed on the server (using Gzip or Brotli), signaling the client to decompress the binary stream before execution."
		},
		"emscripten": {
			title: "Emscripten Compiler Toolchain",
			analogy: "A high-tech adapter kit that takes an engine engineered for a gas racecar (Unity in C# and C++) and rebuilds it so it fits seamlessly inside an electric vehicle (the web browser), translating hardware steering and pedals into web canvas clicks and keyboard events.",
			techFact: "An LLVM-to-WebAssembly compiler toolchain that compiles C and C++ codebases into WebAssembly, WebGL, and JavaScript glue code."
		},
		"windows-sandbox": {
			title: "Windows Sandbox",
			analogy: "A disposable practice room. Its walls reduce exposure, but shared doors still matter.",
			techFact: "A temporary virtualized Windows environment. State is normally discarded on close; networking, clipboard, mapped folders, vulnerabilities, and configuration affect isolation."
		},
		"ransomware": {
			title: "Ransomware",
			analogy: "An intruder locks files and demands payment for access. Backups kept out of reach can help recovery.",
			techFact: "Malware that can encrypt files, steal information, or block access to demand payment. Some variants use symmetric encryption such as AES and protect keys with asymmetric cryptography such as RSA; implementations vary."
		},
		"screen-locker": {
			title: "Screen-locking malware",
			analogy: "An intruder blocks the doorway; that alone does not tell you whether anything inside was also damaged.",
			techFact: "Malware that blocks normal interaction, often with a full-screen demand. A screen lock does not establish that files are safe or unchanged."
		},
		"polymorphic-virus": {
			title: "Polymorphic File Infector",
			analogy: "A master of disguise who changes clothes, wigs, glasses, and gait every time they walk into a bank so static security camera facial recognition never matches their picture, even though their mission remains identical.",
			techFact: "Malicious code that mutates its internal binary signature, decryption routines, or instruction sequences with every infection cycle while preserving its core payload, evading traditional hash-based antivirus signatures."
		},
		"smartscreen": {
			title: "Windows Defender SmartScreen",
			analogy: "A sharp security guard at the building lobby who checks a global digital guest registry before letting any unknown delivery inside; if a package has no verified sender or reputation, the guard raises a red barrier and halts entry.",
			techFact: "A cloud-powered reputation service integrated into Windows that checks downloaded executable signatures and hashes against global Microsoft telemetry to warn users before launching untrusted binaries."
		},
		"fork-bomb": {
			title: "UI Fork Bomb (Process Spawner)",
			analogy: "A magical trick mirror box where touching one reflection causes two more to sprout, and touching either of those spawns four more, quickly filling the room until everyone is squeezed against the walls and can't breathe.",
			techFact: "A process that recursively duplicates itself or loops dialog box creation exponentially, consuming memory, GDI handles, and window message queues until the operating system shell locks up."
		},
		"rogue-antivirus": {
			title: "Rogue Antivirus & Scareware",
			analogy: "A phony mechanic who peers under your car's hood, points to harmless road dust on an air filter, panics that your engine will explode in 30 seconds, and demands $300 on the spot for a magic potion to fix a fake problem.",
			techFact: "Deceptive software that impersonates legitimate antivirus programs, simulates file scanning animations, and reports fabricated malware infections to frighten victims into paying for fraudulent software or installing spyware."
		},
		"volume-shadow-copies": {
			title: "Volume Shadow Copies (VSS)",
			analogy: "An automatic background time-machine camera that takes invisible snapshots of all your files before major changes, allowing you to instantly roll back to yesterday's exact photo if a document gets ruined.",
			techFact: "A Windows storage service (VSS) that creates differential point-in-time backup snapshots of disk volumes, enabling fast system restores and file version rollbacks."
		},
		"wasm-memory-heap": {
			title: "WebAssembly Linear Memory Heap (TOTAL_MEMORY)",
			analogy: "Reserving a dedicated block of parking spots in a garage for your crew before the road trip begins. If you only reserve room for compact cars (256 MB) but your team shows up with loaded trucks (500 MB), the gate won't open; but reserve too much, and the whole garage locks up.",
			techFact: "The contiguous linear memory buffer allocated by the browser for a WebAssembly module, defining the maximum memory heap available for textures, physics, and game variables."
		},
		"banking-trojan": {
			title: "Banking Trojan (e.g. DanaBot)",
			analogy: "Like an undercover identity thief who slips behind the bank teller desk, watching your hands as you enter your PIN and forging your signature before you even finish the transaction.",
			techFact: "A modular malware family designed to capture web banking credentials, inject rogue HTML forms into financial portals, and intercept multi-factor authentication tokens."
		},
		"byovd": {
			title: "BYOVD (Bring Your Own Vulnerable Driver)",
			analogy: "Like an intruder who can't pick a military vault's lock, so they find an old, legally certified maintenance master key that had a known design defect, carrying it inside to unlock the security vault with official permission.",
			techFact: "Bring Your Own Vulnerable Driver is an evasion attack where threat actors drop legitimate, cryptographically signed third-party kernel drivers with known flaws to bypass Windows kernel driver signing and disable security defenses."
		},
		"hvci": {
			title: "HVCI (Hypervisor-Protected Code Integrity)",
			analogy: "Like an armed guard stationed inside an isolated bulletproof checkpoint who scrutinizes the digital hologram on every single worker badge before opening the door to the machine room.",
			techFact: "Hypervisor-protected Code Integrity runs kernel mode validation inside an isolated Virtual Secure Mode (VSM), ensuring only cryptographically verified code executes in the OS kernel."
		},
		"chroot": {
			title: "Chroot Jail / Container Userland",
			analogy: "Like renting a room in a building and changing the lock on that single door so the tenant can never see the hallway or any other apartment in the complex.",
			techFact: "A chroot changes the perceived root directory (/) for an isolated process tree, preventing it from reading or modifying system files outside that sandbox folder."
		},
		"selinux": {
			title: "SELinux (Security-Enhanced Linux)",
			analogy: "Like an unbending corporate compliance officer who checks a thick binder of department rulebooks before letting anyone touch a filing cabinet—even if you're the building owner (root), if the rule isn't written down, you're denied.",
			techFact: "Security-Enhanced Linux implements Mandatory Access Control (MAC) via kernel security policies, confining processes and file contexts even when run by the root user."
		},
		"smb": {
			title: "SMB (Server Message Block)",
			analogy: "Like an inter-office motorized file cart that rolls between desks on the same floor, allowing coworkers to view and modify shared folders as if they were sitting on their own desk.",
			techFact: "SMB is an application-layer network protocol primarily used by Windows and Samba for sharing files, printers, and serial ports over a local TCP/IP network (port 445)."
		},

		"rsat": {
			title: "RSAT (Remote Server Administration Tools)",
			analogy: "Like a universal management remote that lets building superintendents adjust lights, keycards, and elevator permissions across all company skyscrapers right from their living room sofa.",
			techFact: "RSAT provides administrative consoles (Active Directory Users & Computers, Group Policy, DNS) enabling IT engineers to manage Windows Server roles remotely from a client workstation."
		},
		"sodimm": {
			title: "SO-DIMM RAM Module",
			analogy: "Like the physical surface area of your workbench: the wider your desk, the more active tools and blueprints you can keep within arm's reach simultaneously before having to put them away into filing drawers (the hard drive).",
			techFact: "Small Outline Dual In-line Memory Modules are compact RAM boards designed for laptops and mini-PCs, providing high-speed volatile scratchpad storage directly accessible by the CPU memory controller."
		},
		"proot": {
			title: "PRoot (Unprivileged Chroot Emulator)",
			analogy: "Like wearing augmented-reality glasses that trick your software into believing it's running inside a completely different operating system without needing permission from the landlord.",
			techFact: "PRoot uses the ptrace system call to intercept and rewrite filesystem calls in user space, emulating chroot, mount, and root permissions on unrooted Android devices."
		},
		"sysmon": {
			title: "Microsoft Sysmon (System Monitor)",
			analogy: "Like a high-speed black-box flight recorder installed in your computer's engine room, logging every single ignition spark, door opening, and wire connection with a timestamp.",
			techFact: "Sysmon is a Windows system service and device driver that monitors and logs detailed system activity (process creation, network connections, file changes) to the Windows Event Log."
		},
		"conky": {
			title: "Conky System Monitor",
			analogy: "Like a transparent fighter-jet heads-up display (HUD) projected directly onto your windshield, showing fuel levels, engine RPM, and temperature without blocking your view of the road.",
			techFact: "Conky is a lightweight, highly configurable desktop system telemetry monitor for X11/Wayland that renders live CPU, RAM, network, and storage stats directly on the root desktop window."
		},
		"busybox": {
			title: "BusyBox (The Swiss Army Knife of Embedded Linux)",
			analogy: "Like a pocket multi-tool that combines a screwdriver, pliers, scissors, and bottle opener all into one tiny folding handle instead of carrying an entire 50-pound mechanics toolbox.",
			techFact: "BusyBox combines tiny versions of many standard UNIX utilities into a single multi-call binary, extensively used in embedded devices, initramfs, and Alpine Linux."
		},
		"x11vnc": {
			title: "X11VNC Desktop Server",
			analogy: "Like a live high-definition security camera pointing at your desk display paired with an electronic mirror that lets you reach in through the glass from another room to move the mouse and type.",
			techFact: "X11VNC is a VNC server that shares an existing X11 desktop display rather than creating an artificial virtual framebuffer, allowing real-time remote GUI interaction."
		},
		"ssms": {
			title: "Microsoft SQL Server Management Studio (SSMS)",
			analogy: "Like the master control desk of a giant digital library that lets researchers query millions of catalog card drawers, re-index shelves, and inspect visitor permissions with precision commands.",
			techFact: "SSMS is an integrated environment for configuring, managing, and administering all components within Microsoft SQL Server, featuring graphical query design, execution plans, and Transact-SQL (T-SQL) editors."
		},
		"fat32-vs-ntfs": {
			title: "FAT32 vs. NTFS Filesystems",
			analogy: "Like an open spiral-bound notebook that any kid can write in with no locks (FAT32) versus a biometric security binder with per-page authorization stamps and an automatic paper-jam rewind journal (NTFS).",
			techFact: "FAT32 is a legacy filesystem with universal device compatibility but a 4GB file size limit and no Access Control Lists (ACLs); NTFS provides journaled reliability, file permissions, and multi-terabyte volume scaling."
		},
		"bitlocker": {
			title: "BitLocker Drive Encryption",
			analogy: "Like putting all contents of a metal shipping crate into an unbreakable digital cipher safe that scrambles into meaningless static the second it is unplugged from the authorized truck.",
			techFact: "BitLocker provides full-volume encryption using AES-128 or AES-256 with TPM hardware key binding, protecting offline data from unauthorized drive extraction."
		},
		"john-the-ripper": {
			title: "John the Ripper (Hash Cracking Suite)",
			analogy: "Like a rapid-fire master locksmith who feeds thousands of known key patterns into a mysterious lock in fractions of a second to discover which exact key cuts produced the lock.",
			techFact: "John the Ripper is an open-source password security auditing tool that tests dictionary wordlists and rule permutations against cryptographic hash algorithms (MD5, SHA, NTLM) to identify weak passwords."
		},
		"gdi": {
			title: "Windows GDI (Graphics Device Interface)",
			analogy: "Like the mechanical drawing arm inside an architect's drafting desk that draws lines, shapes, and text onto the computer screen on command.",
			techFact: "GDI is the legacy 2D graphics subsystem in Windows responsible for rendering lines, curves, fonts, and bitmaps to display devices and printers."
		},
		"aduc": {
			title: "Active Directory Users & Computers (ADUC)",
			analogy: "Like the central HR filing room for an entire 10,000-person corporation, where employee badges, job titles, department access cards, and password resets are all maintained.",
			techFact: "ADUC is the primary MMC snap-in for managing Active Directory Domain Services (AD DS) objects, including user accounts, security groups, organizational units (OUs), and computer join states."
		},
		"rdp": {
			title: "RDP (Remote Desktop Protocol)",
			analogy: "Like an ultra-long virtual monitor cable and wireless keyboard receiver stretching across the country, letting you interact with an office PC as if you were sitting right in front of it.",
			techFact: "RDP is a proprietary Microsoft network protocol running on TCP port 3389 that provides graphical user interface remote management with display caching and input redirection."
		},
		"forensics-disk-image": {
			title: "Forensic Disk Image (E01 / Raw DD)",
			analogy: "Like creating an exact molecular wax cast of a physical key or crime scene footprint before examining it, so the original evidence is never altered or contaminated.",
			techFact: "A bit-stream forensic disk image copies every single sector (allocated and unallocated) along with cryptographic hash verification (MD5/SHA1) to preserve chain of custody."
		},
		"thermal-paste": {
			title: "Thermal Interface Material (TIM / Heatsink Paste)",
			analogy: "Like spreading a thin layer of heat-conducting butter between two rough cast-iron pans pressed together, squeezing out every microscopic pocket of trapped air so heat flows freely.",
			techFact: "Thermal paste fills microscopic air voids between the CPU integrated heat spreader (IHS) and the heatsink baseplate, replacing poorly conducting air with high-conductivity compound."
		},
		"cloud-vm": {
			title: "Cloud Virtual Machine (Azure / GCP)",
			analogy: "Like renting a fully furnished apartment on the 40th floor of a giant skyscraper for an afternoon, using its power and high-speed elevator, and checking out when your work is done.",
			techFact: "Cloud VMs run on hypervisor-managed enterprise server clusters (Azure Hyper-V, GCP KVM), providing elastically provisioned virtual CPUs, RAM, and storage on demand."
		},
		"phone-link": {
			title: "Microsoft Phone Link (Cross-Device Integration)",
			analogy: "Like a mirrored display window on your desk monitor that relays notifications, photos, and calls from the smartphone in your coat pocket without needing to pull it out.",
			techFact: "Microsoft Phone Link uses Bluetooth and Wi-Fi Direct/LAN tunnels to synchronize SMS messages, push notifications, and calls between mobile devices and Windows."
		},
		"odata": {
			title: "OData (Open Data Protocol)",
			analogy: "Like a universal restaurant ordering form where you can check specific boxes to filter out onions, sort dishes by price, and only receive the exact side orders you asked for in a neat package.",
			techFact: "OData defines a standard set of best practices for building and consuming RESTful APIs, enabling clients to query and filter relational datasets using URL parameters ($filter, $select, $orderby)."
		},
		"uefi-firmware": {
			title: "UEFI / BIOS Firmware",
			analogy: "Like the computer's biological brainstem: before the conscious mind (the operating system) wakes up, it handles breathing, checks heartbeats, and tests all limbs to verify the body is alive.",
			techFact: "Unified Extensible Firmware Interface (UEFI) is low-level platform code stored in non-volatile flash ROM that initializes hardware components and hands control to the OS bootloader."
		},
		"mfa": {
			title: "Multi-Factor Authentication (MFA / 2FA)",
			analogy: "Like entering a bank vault that requires both a physical brass key that you carry in your pocket AND a unique one-time SMS or fingerprint scan from the security guard at the door.",
			techFact: "MFA verifies digital identity by requiring two or more distinct credential categories: something you know (password), something you have (phone/token), or something you are (biometrics)."
		},
		"powershell": {
			title: "PowerShell (Object-Oriented Automation)",
			analogy: "Like an intelligent factory conveyor belt that passes actual complete parts (rich data objects) between workers, rather than just shouting raw text numbers down the hallway.",
			techFact: "PowerShell is Microsoft's cross-platform automation shell that passes structured .NET objects between cmdlets rather than unformatted text streams."
		},
		"active-directory": {
			title: "Active Directory (Enterprise Identity Service)",
			analogy: "Like a master corporate credential registry that issues a single photo ID badge granting access to every office room, elevator, and printer across 50 company buildings.",
			techFact: "Active Directory Domain Services (AD DS) provides centralized user identity, Kerberos authentication, and Group Policy management across enterprise domains."
		},
		"ssh": {
			title: "SSH (Secure Shell Protocol)",
			analogy: "Like an encrypted private phone line connecting your keyboard directly to a remote server, ensuring that no eavesdropper on the local network can read passwords or keystrokes.",
			techFact: "SSH is a cryptographic network protocol operating on TCP port 22 for secure remote administration and encrypted command execution."
		},
		"dwdm": {
			title: "DWDM (Dense Wavelength Division Multiplexing)",
			analogy: "Shining dozens of flashlights of completely different rainbow colors down the exact same hollow glass tube at the same moment. Even though they travel together down the same pipe, each color beam never gets mixed up and can be separated cleanly at the other end.",
			techFact: "DWDM (Dense Wavelength Division Multiplexing) packs up to 96+ distinct optical wavelengths (colors of light) into a single hair-thin glass strand, scaling deep-sea subsea cables to transport hundreds of Terabits per second across oceans."
		},
		"subsea-fiber": {
			title: "Subsea Optical Fiber Cable",
			analogy: "A heavy garden hose wrapped in thick steel armor and waterproof tar laying across thousands of miles of pitch-black ocean floor, carrying microscopic laser pulses back and forth between continents at nearly the speed of light.",
			techFact: "Submarine telecommunications cables span over 1.4 million kilometers across ocean seabeds, carrying over 99% of all international intercontinental data traffic using silica glass fiber pairs."
		},
		"ixp": {
			title: "Internet Exchange Point (IXP)",
			analogy: "A giant international airport terminal where dozens of different airlines park their planes at adjacent gates, allowing passengers to switch flights by walking across the hallway rather than flying to another city first.",
			techFact: "An Internet Exchange Point (IXP) is a physical data center facility where Internet Service Providers (ISPs), CDNs, and backbone carriers connect their autonomous systems together directly via BGP peering without paying third-party transit fees."
		},
		"cable-landing-station": {
			title: "Cable Landing Station (CLS)",
			analogy: "The coastal ferry dock where giant ocean car carriers pull up to shore, offloading thousands of vehicles directly onto the coastal highway system.",
			techFact: "A Cable Landing Station (CLS) is a hardened terrestrial shore facility where undersea submarine cables emerge from the ocean bed, housing high-voltage power feed equipment (PFE) and optical terminal transmission equipment (SLTE)."
		},
		"bgp-peering": {
			title: "BGP Peering (Border Gateway Protocol)",
			analogy: "Two major courier companies agreeing to open an interior doorway between their adjacent sorting warehouses, so they can hand packages directly to each other instead of buying retail postage stamps.",
			techFact: "Border Gateway Protocol (BGP) is the routing protocol of the global internet. Peering allows two independent network autonomous systems (AS) to exchange routing prefixes and traffic directly on equal settlement-free terms."
		},
		"beach-manhole": {
			title: "Beach Manhole (BMH)",
			analogy: "The underground concrete cellar hatch right near the tide line where heavy reinforced outdoor storm pipes transition into lightweight indoor household plumbing.",
			techFact: "A Beach Manhole (BMH) is a reinforced concrete chamber built just above the high-water shoreline where heavily armored wet-plant ocean cables are anchored, spliced, and transitioned into lighter terrestrial duct cables heading inland."
		},
		"power-feed-equipment": {
			title: "Power Feed Equipment (PFE)",
			analogy: "An ultra-high-voltage power plant on shore pumping thousands of volts down a single continuous copper wire buried in the seabed, keeping emergency water pumps running along thousands of miles of underwater pipeline.",
			techFact: "Power Feed Equipment (PFE) delivers constant direct current (typically up to 10,000–15,000 Volts DC at ~1 Ampere) through the cable's internal copper conductor to power underwater optical repeaters stationed every 50–100 km across the ocean."
		},
		"dark-fiber": {
			title: "Dark Fiber",
			analogy: "Building an 8-lane concrete highway through the countryside but leaving 6 lanes unpainted with no toll booths open yet, ready to be used the second traffic surges in future years.",
			techFact: "Dark fiber refers to unlit optical fiber strands laid in the ground or seabed that currently have no laser transmitters or receivers attached, providing reserve capacity for future network expansion without digging up new cables."
		},
		"tbps": {
			title: "Tbps (Terabits Per Second)",
			analogy: "Water flowing through a pipe so massive that an entire Olympic swimming pool's worth of water pours through every single second.",
			techFact: "One Terabit per second (1 Tbps) equals 1,000 Gigabits per second, or 1,000,000,000,000 bits per second—enough capacity to stream hundreds of thousands of simultaneous 4K HDR movies concurrently."
		},
		"tier-1-carrier": {title: "Tier-1 transit network", analogy: "Large networks can exchange traffic with peers without buying upstream transit; an exchange building is a place where networks connect.", techFact: "Tier-1 describes transit reachability through settlement-free peering. An Internet exchange point is not automatically a Tier-1 network."},
		"subsea-repeater": {
			title: "Subsea Optical Repeater (EDFA)",
			analogy: "Relay runners stationed every few miles along a 100-mile mountain trail, grabbing the baton from an exhausted runner and sprinting forward at full speed so momentum is never lost.",
			techFact: "Subsea optical repeaters use Erbium-Doped Fiber Amplifiers (EDFA) placed every 50 to 90 km along the seabed to re-amplify decaying laser signals optically without converting photons into electrical signals."
		},
		"optical-transit-arc": {title: "A schematic connectivity arc", analogy: "A route drawn on a map explains a connection without tracing every street used by a delivery truck.", techFact: "An animated arc on this page is an illustrative corridor. It does not show measured packets, an exact physical fiber route, or a live circuit."},
		"webgl": {
			title: "WebGL 3D Planetary Graphics",
			analogy: "An architect spinning a glowing, physical miniature globe on a display pedestal in a showroom, letting you walk around and zoom into any corner with your own eyes.",
			techFact: "WebGL (Web Graphics Library) is a JavaScript API for rendering high-performance 2D and 3D computer graphics inside any standard web browser using the device's hardware graphics card (GPU) without third-party plugins."
		},
		"telegeography": {
			title: "TeleGeography Telecom Cartography",
			analogy: "An international oceanographic atlas that meticulously maps every underwater shipping lane, lighthouse, and port across all seven seas.",
			techFact: "TeleGeography is the industry-standard telecommunications market research and cartography firm that tracks global submarine cables, landing stations, bandwidth pricing, and international fiber routes."
		},

		"fast-pair-uuid": {
			title: "Fast Pair UUID 0xFE2C (Bluetooth Handshake Badge)",
			analogy: "Think of it like wearing a bright yellow backstage VIP wristband at a concert: the bouncers (your phone) immediately recognize the wristband from across the room and wave you right through the door without demanding your passport or making you fill out a 3-page visitor log.",
			techFact: "A registered 16-bit Bluetooth Low Energy service identifier. Accessories broadcast this short code so nearby Android and compatible devices immediately display an automatic one-tap connection card with the accessory's picture and name."
		},
		"bluetooth-classic-a2dp": {
			title: "Bluetooth Classic & A2DP (The Firehose Audio Highway)",
			analogy: "Think of it like a heavy firehose pumping gallons of water per second into a swimming pool: it is unbeatable for blasting rich, continuous high-quality stereo sound, but the hose is thick, heavy, and drains the battery reservoir rapidly.",
			techFact: "Advanced Audio Distribution Profile on Bluetooth Classic: streams uncompressed or high-bitrate audio (SBC, AAC, LDAC) at 250-990 kbps over dedicated radio channels, requiring continuous radio power."
		},
		"bluetooth-low-energy": {
			title: "Bluetooth Low Energy / BLE (The Pocket Walkie-Talkie)",
			analogy: "Think of it like tapping someone on the shoulder once every ten minutes to whisper 'Left battery 85%' or 'Switch to Noise Cancelling': it consumes almost zero electrical power, but cannot stream a continuous song.",
			techFact: "A low-power 2.4 GHz radio specification optimized for transmitting small attribute packets intermittently. Devices run for months on coin-cell batteries while sleeping 99% of the time."
		},
		"corebluetooth": {
			title: "Apple CoreBluetooth (The Strict Courthouse Guard)",
			analogy: "Think of it like a courthouse security checkpoint with a metal detector: if a visitor doesn't have an approved, pre-authorized plastic visitor badge pinned to their jacket, the guard turns them away at the front door without even asking for their name.",
			techFact: "Apple's native iOS framework for managing BLE peripherals. It aggressively filters scan results and strips device names unless an app explicitly requests approved service UUIDs or initiates open discovery."
		},
		"web-bluetooth-api": {
			title: "Web Bluetooth API (Browser Hardware Bridge)",
			analogy: "Think of it like a website for a smart lightbulb being able to reach right out through your computer monitor, walk into your living room, and twist the bulb on without requiring you to download an app from an app store.",
			techFact: "A standardized W3C browser interface allowing web applications to directly scan, pair, read, and write GATT characteristics to local Bluetooth Low Energy peripherals using client-side JavaScript."
		},
		"gatt-services": {
			title: "GATT (The Labeled Tool Pegboard)",
			analogy: "Think of it like a well-organized garage workbench where every tool has its own labeled outline on the wall: Hammer goes on Hook #1, Screwdriver on Hook #2. Any mechanic walking into the garage knows exactly where to reach without rummaging.",
			techFact: "Generic Attribute Profile: the hierarchical structure of Bluetooth Low Energy, grouping related parameters into standardized Services and Characteristics identified by 16-bit or 128-bit UUIDs."
		},
		"tailscale-serve": {
			title: "Tailscale Serve (The Private Intercom Tube)",
			analogy: "Think of it like a private pneumatic delivery tube connecting your basement hobby shop straight to your nightstand: completely hidden and inaccessible to anyone walking down the street outside, but instantly serving private tools inside your own home.",
			techFact: "A Tailscale feature that routes local port traffic through private WireGuard tunnels, automatically provisioning and terminating valid public Let's Encrypt TLS certificates for your tailnet domain."
		},
		"wii-optical-disc": {
			title: "Wii Optical Disc (Proprietary Encrypted Media)",
			analogy: "Think of it like a vinyl record with grooves cut in a reverse spiral and stamped with a secret wax stamp: normal record players scrape and skip off the edge, but a custom needle reads the hidden grooves flawlessly.",
			techFact: "A proprietary DVD-based optical media format engineered by Panasonic and Nintendo for the Wii console. It incorporates physical disc burst cutting areas and hardware-encrypted partition blocks."
		},
		"aes-128-cbc": {
			title: "AES-128-CBC (The Interlocking Padlocks)",
			analogy: "Think of it like a chain of 100 padlocks where each lock can only be opened if you use the key AND the exact scrap of metal that fell out of the previous lock: you cannot tamper with Lock #40 without breaking every single lock after it.",
			techFact: "Advanced Encryption Standard in Cipher Block Chaining mode: an algorithm where each 128-bit block of plain data is blended (XORed) with the previous encrypted block before transformation, ensuring identical patterns become completely randomized."
		},
		"fst-filesystem": {
			title: "Nintendo FST (The Secret Game Index Card)",
			analogy: "Think of it like a treasure map index scribbled in secret code in a captain's notebook: instead of searching every island, the captain looks at Line 12 to find the exact compass bearing and depth of the treasure chest.",
			techFact: "A compact binary directory table used in GameCube and Wii optical disc images, mapping string filename offsets directly to sector clusters and byte lengths on the disc."
		},
		"brstm": {
			title: "Nintendo BRSTM (Looping Studio Master)",
			analogy: "Think of it like a vintage magnetic tape cassette with the ends spliced together in an endless circle: the console plays the intro once, and then seamlessly loops the middle battle theme for four hours without a single audible seam or pause.",
			techFact: "Binary Revolution Stream: Nintendo's proprietary audio container for Wii and GameCube titles. It pairs ADPCM audio streams with precise start/end sample markers for gapless runtime music looping."
		},
		"adpcm-thp": {
			title: "ADPCM (Difference Sound Recorder)",
			analogy: "Think of it like hiking up a rocky hill and only recording how many inches you stepped up or down from your last step, rather than measuring your total elevation from sea level each second: it cuts the size of your notepad by 75%.",
			techFact: "Adaptive Differential Pulse Code Modulation used in THP video/audio: compresses audio by quantizing the delta between consecutive waveform samples rather than storing absolute 16-bit linear PCM numbers."
		},
		"thread-pool-executor": {
			title: "ThreadPoolExecutor (The Multi-Chef Kitchen)",
			analogy: "Think of it like a busy pizzeria kitchen with 16 identical pizza ovens and 16 line cooks: instead of baking one personal pizza at a time and waiting 10 minutes for each, all 16 cooks slide their pizzas into all 16 ovens at the exact same second.",
			techFact: "A Python concurrency manager from concurrent.futures that maintains a pool of worker threads, asynchronously distributing batches of execution jobs across available CPU cores."
		},
		"id3-metadata": {
			title: "ID3 Metadata Tags (Digital Album Liner Notes)",
			analogy: "Think of it like laser-engraving the band name, album title, track number, and cover art directly onto the shiny surface of an audio CD so your car's dashboard screen displays the song title the second you insert the disc.",
			techFact: "A standardized metadata container format stored at the beginning or end of MP3 audio files, containing structured text fields (TIT2 title, TPE1 artist, TALB album, TRCK track number) and embedded artwork."
		},
		"bathymetry": {
			title: "Bathymetry (Underwater Topography)",
			analogy: "Think of it like draining all the water out of a lake and driving a 4x4 truck across the dry mud: bathymetry is the map of all the underwater valleys, steep cliffs, flat plateaus, and deep trenches hidden beneath the waves.",
			techFact: "The measurement and mapping of water depth in oceans, seas, and lakes. Depths are surveyed via echo sounders (sonar) or lidar to produce isobath depth contour vectors."
		},
		"screen-wake-lock": {title: "Requesting an awake display", analogy: "Ask the device not to dim while the page is in use. The device can still decline or revoke the request.", techFact: "Screen Wake Lock depends on browser support, visibility, device policy, and power conditions. It does not guarantee that a display stays on indefinitely."},
		"dead-reckoning": {
			title: "Dead Reckoning (Blindfolded Step Counting)",
			analogy: "Think of it like closing your eyes in your bedroom, taking 10 steps forward, turning 90 degrees right, and taking 5 steps: even without seeing the room, you can calculate that you are standing right in front of your closet.",
			techFact: "A navigational process that calculates one's current position and heading by estimating the direction, speed, and elapsed time traveled from a previously known fix without relying solely on external GPS satellites."
		},
		"free-space-path-loss": {
			title: "Free-Space Path Loss / FSPL (The Flashlight in Fog)",
			analogy: "Think of it like shining a small pocket flashlight across an enormous soccer field: the beam is blindingly bright an inch from the lens, but spreads out thin and dim by the time it reaches the goal line 100 yards away.",
			techFact: "The mathematical attenuation of an electromagnetic radio wave as it radiates through open space, proportional to the square of the distance and the square of the radio frequency."
		},
		"sgp4-sdp4": {
			title: "SGP4/SDP4 (Planetary Orbit Clockwork)",
			analogy: "Think of it like knowing the exact speed and swing of a giant grandfather clock pendulum: by timing one swing, you can calculate with pinpoint accuracy where the brass pendulum will be at 3:15 PM next Thursday.",
			techFact: "Simplified General Perturbations models: analytical mathematical equations that calculate orbital state vectors (position and velocity) of near-Earth satellites at any given second using NORAD two-line elements (TLE)."
		},
		"exif-metadata": {
			title: "EXIF Metadata (The Camera's Black Box)",
			analogy: "Think of it like a receipt printed on the back of every photograph listing the exact camera model, lens shutter speed, f-stop aperture, timestamp, and GPS coordinates where the photographer was standing.",
			techFact: "Exchangeable Image File Format: a specification embedded in JPEG and TIFF headers that logs camera serial numbers, focal length, exposure time, ISO speed, and date/time."
		},
		"apple-silicon-mps": {
			title: "Apple Silicon Metal (MPS Acceleration)",
			analogy: "Instead of hiring a single world-class mathematician to do thousands of simple additions one by one with a pencil, handing the calculation sheets to a stadium full of 2,000 high school students who all solve their one assigned math problem at the exact same second.",
			techFact: "Apple's low-level graphics and neural compute framework. Executes high-volume matrix multiplication in parallel across the Mac's integrated GPU cores rather than sequential CPU execution."
		},
		"autoregressive-chaining": {
			title: "Autoregressive Continuation Chaining",
			analogy: "A group storytelling game around a campfire where each person is only allowed to speak three sentences at a time, but they must listen carefully to the last three words whispered by the person before them so the story stays on the exact same plot.",
			techFact: "Generating audio piece-by-piece where each new second of sound uses the immediate preceding seconds as acoustic context, ensuring continuous key, tempo, and rhythm across boundaries."
		},
		"autoregressive-drift": {title: "Accumulating generation errors", analogy: "A story continued from earlier invented details can drift further from the intended plot.", techFact: "When generated outputs become later inputs, errors can propagate. The cause is not necessarily floating-point rounding, and growth is not universally exponential."},
		"unified-memory-architecture": {
			title: "Unified Memory Architecture (The Shared Kitchen Island)",
			analogy: "A head chef (CPU) and a pastry decorator (GPU) working at the exact same giant wooden kitchen table. When the chef finishes rolling the dough, they don't pack it into a cooler, load it onto a delivery van, and ship it across town to the decorator's kitchen—the decorator simply reaches across the table and starts piping the icing immediately.",
			techFact: "Apple Silicon packages the CPU, GPU, and Neural Engine with a single high-bandwidth memory pool, eliminating the latency and power cost of copying gigabytes of AI model weights across PCIe buses."
		},
		"diffusion-transformer": {
			title: "Diffusion Transformer (The Marble Sculptor)",
			analogy: "A master stone sculptor starting with an ugly, rough slab of jagged white marble. Instead of building a statue out of clay piece by piece, they start with total chaos, squint at the stone, and gently chisel away tiny chips of unwanted dust layer by layer until a smooth, gorgeous musical melody emerges.",
			techFact: "A generative AI architecture that synthesizes audio or images by starting with pure Gaussian random static and iteratively refining it into coherent sound guided by text prompts and transformer attention."
		},
		"torchsde": {
			title: "Stochastic Differential Equations (torchsde)",
			analogy: "Steering a kayak down a rushing mountain river full of swirling eddies and crosswinds: you have a general map pointing downstream toward the lake, but at every single paddle stroke you must calculate random water splashes and wind gusts to keep the boat glide smooth and upright.",
			techFact: "A mathematical solver library in PyTorch that integrates differential equations influenced by random noise, enabling high-quality multi-step diffusion sampling for audio synthesis."
		},
		"neural-audio-codec": {
			title: "Neural Audio Codec (The Shorthand Stenographer)",
			analogy: "A court stenographer who doesn't write down every single letter of the English alphabet, but uses a special custom shorthand keyboard where a single key combination represents an entire 10-word legal phrase, letting them capture an hour-long trial in a tiny pocket notebook.",
			techFact: "A deep-learning audio compressor (such as Meta's EnCodec) that condenses raw waveforms into compact integer tokens (codebooks) and decompresses them back into audible sound with minimal file size."
		},
		"context-window": {
			title: "Context Window (The Short-Term Working Memory)",
			analogy: "An air traffic controller's desktop whiteboard that only has room to write down the call signs of the last 10 airplanes. The moment an 11th plane calls on the radio, the controller must erase the very first flight from the board to make room for the new one.",
			techFact: "The maximum sequence length an attention mechanism can examine simultaneously. In MusicGen, 2,048 tokens at 50 tokens/second enforces an absolute hard acoustic ceiling of ~40.96 seconds of memory."
		},
		"equal-power-crossfade": {
			title: "Equal-Power Crossfading (The Seamless Relay Handoff)",
			analogy: "Two Olympic sprinters passing a baton: the incoming runner doesn't drop to a dead stop while the next runner starts from a standstill (which would cause a dip in race momentum). Instead, both runners sprint at top speed side-by-side for 20 meters so the baton never loses a single mile-per-hour of forward energy.",
			techFact: "Blending two audio waveforms using circular sine and cosine curves (cos²(t) + sin²(t) = 1.0) so the perceived acoustic sound pressure level remains mathematically constant with no dip in volume at the seam."
		},
		"de-harshing-filter": {
			title: "De-Harshing Notch Filter (The Glare Shield)",
			analogy: "Wearing specialized shooting glasses at an outdoor archery range that tint out only the harsh glare of neon green fluorescent lights while keeping the entire rest of the landscape in bright, natural, vivid color.",
			techFact: "Targeted bell parametric EQ filters that carve out specific narrow resonant frequencies (such as 3.8 kHz, 7.5 kHz, and 11 kHz) where digital compression artifacts cause ear-piercing metallic whistling."
		},
		"haas-spatializer": {
			title: "Haas Spatializer (The Living Room Acoustic Illusion)",
			analogy: "Snapping your fingers in a large cathedral: your left ear hears the snap direct from your thumb, while your right ear hears the exact same snap 15 milliseconds later bouncing off the stone wall on your right, instantly tricking your brain into knowing you are in a massive, spacious room.",
			techFact: "A psychoacoustic trick that delays one stereo channel by 10 to 20 milliseconds relative to the other, creating a wide, immersive three-dimensional stereo image from a mono audio track without phase cancellation."
		},
		"gated-model": {
			title: "Gated Model Authentication (The VIP Membership Badge)",
			analogy: "Entering a private woodworking workshop where the master carpenter lets anyone use their high-end industrial power tools for free, but you must first sign a safety waiver at the front desk and scan your digital badge at the turnstile.",
			techFact: "A Hugging Face repository where weights are restricted until a registered user signs the creator's community license terms and presents an authorized API access token (HF_TOKEN) on download."
		},
		"transient-cold-start": {
			title: "Transient Cold-Start Clicks & Micro-Fades",
			analogy: "Dropping a vinyl record needle straight down onto a spinning turntable with the speakers turned to maximum volume: you get a loud, startling 'THUMP' pop. A micro-fade is like gently raising the volume fader with your fingertips over a third of a second right as the needle meets the groove.",
			techFact: "A 0.3-second linear volume ramp applied to the beginning of generated audio to prevent the loudspeaker cone from violently jumping from zero to high amplitude, eliminating initial pop clicks."
		},
		"true-peak-limiter": {
			title: "True-peak limiting and loudness normalization",
			analogy: "A peak ceiling limits sudden spikes; a separate volume target sets the average level.",
			techFact: "A true-peak limiter estimates peaks between samples and limits them to a chosen ceiling. Loudness normalization is a separate operation measured in LUFS. Targets vary by platform; neither operation guarantees every playback chain will avoid clipping."
		},
		"shell-environment-isolation": {
			title: "Shell environment and .env loading",
			analogy: "Two desks can have different notes. A configuration file supplies chosen settings to one desk.",
			techFact: "A new process inherits its parent environment. A desktop launcher may therefore receive different variables from an existing terminal. Explicit configuration loading can provide missing values; a .env file is not a security isolation boundary."
		},
		"safetensors": {
			title: "Safetensors",
			analogy: "A labeled container for arrays rather than a program that must run to unpack them.",
			techFact: "A tensor serialization format designed to avoid pickle-style arbitrary code execution during deserialization. It does not establish that model behavior, surrounding code, or every loader implementation is safe; load time depends on storage and tensor size."
		},
		"cas-chunking": {
			title: "Content-Addressable Storage (CAS Chunking)",
			analogy: "Ordering an encyclopedia where each individual volume has a unique fingerprint stamped on the spine: 10 mail trucks deliver different chapters at the exact same time to your porch, and you only slide the books onto your shelf once the delivery of every chapter is verified.",
			techFact: "Splitting large model checkpoint files into independent content-hashed binary blocks downloaded concurrently via parallel HTTP range requests and assembled on disk."
		},
		"mmap-zero-copy": {title: "Memory-mapped files", analogy: "A file can be accessed through an address map instead of copying the whole book before opening a page.", techFact: "Memory mapping exposes file-backed pages in virtual memory. Access can still require disk I/O and physical RAM; it is not instantaneous access to arbitrarily large models."},
		"midi-delta-time": {
			title: "MIDI Delta-Time (The Stopwatch Between Notes)",
			analogy: "A musical conductor telling a drummer: 'Don't look at the clock on the wall—just count 3 heartbeats after the singer stops, and then hit the cymbal.' If you accidentally erase the 3 heartbeats of silence from the instructions, the drummer hits the cymbal while the singer is still mid-word.",
			techFact: "Standard MIDI files record elapsed ticks between successive events rather than absolute wall-clock times. Discarding skipped events without preserving their delta times causes subsequent notes to collapse forward prematurely."
		},
		"stem-separation": {
			title: "Audio Stem Separation (Unbaking a Cake)",
			analogy: "Taking a fully baked chocolate cake and somehow magically pulling out the raw cocoa powder, pure white sugar, cracked eggs, and melted butter back into four separate glass bowls on the counter.",
			techFact: "Using deep neural networks to isolate mixed stereo music tracks into individual discrete audio stems: isolated vocals, drums, bassline, and other accompaniment."
		},
		"soundfonts": {
			title: "SoundFonts & FluidSynth (The Digital Player Piano)",
			analogy: "An old-fashioned mechanical player piano that uses a paper roll with punched holes. The paper roll doesn't make any sound by itself—it just tells the piano's felt hammers exactly which physical metal strings to strike and how hard to hit them.",
			techFact: "A SoundFont (.sf2) contains digital recordings of real acoustic instruments at various pitches and velocities. Software synths (like FluidSynth) read MIDI instructions and trigger the matching samples."
		},
		"vision-neural-ocr": {
			title: "Apple Vision Neural OCR (The Arena Scorekeeper)",
			analogy: "A sharp-eyed referee sitting in the bleachers of a high school gymnasium who looks up at the glowing digital scoreboard, reads the bright red 7-segment numbers in a fraction of a second, and writes them straight down onto the official scoresheet without ever asking the scoreboard operator.",
			techFact: "Apple's native Vision framework (VNRecognizeTextRequest) runs machine-learning character recognition directly on Apple Silicon's Neural Engine, extracting text from images entirely offline without cloud APIs or external OCR dependencies."
		},
		"exif-temporal-harvesting": {
			title: "EXIF Timestamp Harvesting (The Shutter Date Stamp)",
			analogy: "A vintage 1990s disposable film camera that burns a bright orange date-and-time stamp into the bottom corner of the physical photographic negative the exact instant you click the shutter button.",
			techFact: "Digital cameras and smartphones embed structured metadata into image files following the Exchangeable Image File (EXIF) standard; the DateTimeOriginal tag records the precise sensor capture timestamp independent of subsequent file transfers or saves."
		},
		"heic-sips-transcoding": {
			title: "SIPS Image Transcoding (The Border Passport Translator)",
			analogy: "A multilingual customs officer at an international airport border crossing who takes an exotic foreign ID booklet that the local baggage scanner can't read, and instantly photocopies it into a standard laminated travel card so you can walk through security without delay.",
			techFact: "macOS's built-in Scriptable Image Processing System (sips) converts Apple's proprietary High-Efficiency Image Container (HEIC) format into ubiquitous Web-compatible JPEG bytes in milliseconds, bypassing browser decoding limitations."
		},
		"aha-clinical-staging": {
			title: "AHA Clinical Hypertension Classification (The Tire Pressure Color Gauge)",
			analogy: "A tire pressure gauge on a service station air pump with colored dial zones: green for safe highway driving, yellow for slightly over-inflated, and bright flashing red warning you that the tire is at dangerous risk of a blowout.",
			techFact: "The American Heart Association (AHA) defines clinical blood pressure stages (Normal, Elevated, Stage 1, Stage 2, and Hypertensive Crisis) based on systolic and diastolic thresholds, enabling automated risk categorization."
		},
		"atomic-json-persistence": {title: "Atomic file replacement", analogy: "Swap a completed page for the old page in one step, rather than overwriting half of it. You still need backups and durable storage.", techFact: "A successful same-filesystem rename can provide atomic replacement. Power-loss durability, flushes, directory syncing, filesystem behavior, backups, and accidental deletion are separate concerns."},
		"decoupled-desktop-launcher": {
			title: "Decoupled Architecture (The Car Keys vs. The Garage)",
			analogy: "Carrying your lightweight metal car key around in your pocket on a keychain. If you accidentally misplace your keys or drop them in the grass, your actual 3,000-pound automobile is still parked completely safe and locked inside your brick garage.",
			techFact: "Separating the user-facing launcher shortcut (~/Desktop) from the persistent data and server codebase (~/Documents/BloodPressureTracker) protects medical history databases from accidental desktop cleanup or deletion."
		},
		"http-broken-pipe": {
			title: "HTTP Broken Pipe Connection Reset (Hanging Up the Phone Mid-Sentence)",
			analogy: "Starting to read an important doctor's prescription out loud over a landline telephone, only to hear an abrupt click and a dead dial tone because the person on the other end slammed down the receiver before you could say another word.",
			techFact: "A POSIX BrokenPipeError (Errno 32) occurs when a web server attempts to write response data over a TCP socket that has already been closed or terminated by the client browser (e.g. when rejecting an unrenderable image format)."
		},
		"tls-bad-request": {
			title: "TLS 400 Handshake Rejection (Secret Spy Code at the Drive-Thru)",
			analogy: "Walking up to an old-school fast-food drive-thru microphone and reciting a heavily scrambled military cipher. The worker inside only speaks plain English, hears deafening static noise, and shouts back: 'I have no idea what you just said, try again in plain speech!'",
			techFact: "When an encrypted HTTPS client attempts to initiate an SSL/TLS cryptographic handshake against a plaintext HTTP server, the server fails to parse the binary byte stream and rejects the request with HTTP 400 Bad Request."
		},
		"watch-chunking": {
			title: "watchOS HTTP Chunking & Content-Length (The Waiter Who Never Leaves)",
			analogy: "A waiter bringing a glass of water to your table, but refusing to say 'Here you go' or walk away. Instead, he just stands frozen staring at you with the pitcher in his hand because nobody ever told him the glass was finished being filled.",
			techFact: "Without an explicit Content-Length header or Connection: close signal, the watchOS URLSession networking stack keeps the socket connection open indefinitely waiting for more data bytes, causing the client execution spinner to freeze."
		},
		"window-focus": {
			title: "Window Focus Stealing (Writing in the Wrong Notebook)",
			analogy: "Sitting at your desk with two open notebooks side-by-side. You intend to take notes in your presentation folder on the right, but your pen is resting on your open phone screen on the left, so every letter you scribble is completely lost.",
			techFact: "macOS System Events key codes are delivered strictly to the process owning active frontmost window focus. If an auxiliary app or iPhone Mirroring has focus, keystrokes are discarded rather than reaching the presentation software."
		},
		"wearable-complication": {
			title: "Hardware Wearable Complication (The Secret Podium Buzzer)",
			analogy: "A game show host who has a small, discreet button hidden under the edge of the wooden podium. Rather than walking over to the big scoreboard to manually flip a card, they casually rest their hand on the wood and click the button while looking straight at the audience.",
			techFact: "A watchOS complication is a dedicated interactive widget embedded on a primary watch face, providing single-tap direct execution of background shortcuts without navigating the watch application launcher."
		},
		"bonjour-mdns": {
			title: "Zero-Config Bonjour mDNS (Shouting a Name Across the Room)",
			analogy: "Calling your best friend across a crowded cafeteria by shouting their nickname, rather than looking up their current street address and mailing them a formal letter every single time they move to a new table.",
			techFact: "Multicast DNS (mDNS / Bonjour) resolves human-friendly local hostnames (like .local) directly to dynamic IP addresses across local network subnets without requiring a centralized DNS server."
		},
		"caffeinate-display-lock": {
			title: "Caffeinate Display Sleep Lock (Propping the Eyelids Open)",
			analogy: "Handing someone a massive mug of hot coffee while they study late for an exam, gently propping their eyelids wide open so they don't accidentally doze off right in the middle of an important sentence.",
			techFact: "The macOS caffeinate utility creates IOKit power-management assertions that prevent display dimming, idle timeouts, or system sleep while presentation software is actively running."
		},
		"applescript-system-events": {
			title: "AppleScript System Events (The Invisible Robot Keyboard)",
			analogy: "An invisible invisible-ink robot sitting right in front of your laptop keyboard that instantly taps physical arrow keys for you the exact millisecond you send it a radio signal.",
			techFact: "A macOS automation subsystem enabling background processes to synthesize hardware keyboard scan codes and control native graphical user interfaces without physical keyboard input."
		},
		"melodic-thresholding": {
			title: "Melodic Onset Thresholding (The Discerning Ear)",
			analogy: "A choir director listening to a rehearsal who completely ignores the singer's deep breath intakes, throat clearings, and shoe scuffs on the floor, and only writes down notes on the sheet music when a true, resonant vocal singing pitch begins.",
			techFact: "Mathematical confidence filters in audio-to-MIDI converters (such as Spotify Basic Pitch) that require energy and pitch probabilities to cross strict thresholds before registering a note onset."
		},
				"anti-stutter-debouncing": {
			title: "Anti-Stutter Note Debouncing (The Singer's Held Breath)",
			analogy: "A singer singing a long, beautiful vowel naturally wavers their voice slightly like a candle flame; instead of a nervous pianist tapping the key six times in a row like Morse code, debouncing tells the pianist to keep their finger pressed firmly down for the whole note.",
			techFact: "Merging contiguous note events sharing identical MIDI pitch numbers within 160ms delta thresholds prevents vibrato micro-modulations from re-triggering rapid mechanical acoustic piano hammer strikes."
		},
		"pre-transcription-noise-gate": {
			title: "Pre-Transcription Noise Gate (The Soundproof Security Guard)",
			analogy: "A bouncer standing at the recording booth door who keeps it sealed tight against faint street noise or guitar echoes from next door, only opening the microphone when someone steps up and actually begins singing.",
			techFact: "Applying an FFmpeg agate at -38dB before feeding isolated vocals into Spotify Basic Pitch ensures residual -60dB intro bleed is forced to true digital silence, eliminating phantom transcribed notes."
		},
		"zero-ducking-amix": {
			title: "Zero-Ducking Audio Mixing (Unlinked Volume Faders)",
			analogy: "A live band where the sound technician promises never to push down the drums and bass faders every time the lead singer steps up to the microphone, so the backing groove keeps its full power from start to finish.",
			techFact: "Configuring FFmpeg amix with normalize=0 and a peak limiter (alimiter=limit=0.96) prevents automatic input stream scaling from halving the backing track volume whenever a lead melody track is present."
		},
		"torchsde-brownian-recursion": {
			title: "torchsde Brownian Interval Recursion (The Infinite Search in the Wrong Drawer)",
			analogy: "Looking through a cabinet of drawers labeled strictly 1 to 50 for a document filed under drawer #0. Instead of stopping and saying 'that drawer doesn't exist,' an overzealous assistant keeps slicing drawer #1 into thinner and thinner half-inch slices over a thousand times until they collapse from total exhaustion.",
			techFact: "When a stochastic SDE noise sampler is queried outside its allocated boundary [sigma_min, sigma_max], the Brownian interval tree recursively splits its left-child intervals in an infinite descent, rapidly exceeding Python's sys.getrecursionlimit() and throwing a fatal RecursionError."
		},
		"boundary-clamping": {title: "Sampler interval adjustment", analogy: "A filing system needs a defined place for edge values, but widening the drawers changes the assumptions you should check.", techFact: "The project notes describe a sampler-boundary workaround. Altering interval bounds can affect stochastic behavior and needs validation for the exact library and model; it is not a general no-effect guarantee."},
		"native-stereo-preservation": {
			title: "Native Stereo Audio Preservation (Two Separate Studio Ears)",
			analogy: "A music producer setting up two high-end binaural microphones on opposite sides of a drum kit to capture the wide left-and-right panning, but an assistant accidentally plugs them both into a single mono guitar cable before sending it to the speakers, squashing the entire panoramic stage into a narrow pinhole.",
			techFact: "Stable Audio Open synthesizes full 44.1 kHz stereo audio across two discrete latent channels (shape 2, N); preserving channel transposition (N, 2) rather than taking an arithmetic mean (mean(dim=0)) prevents the stereo image from collapsing into a flattened mono mixdown prior to studio mastering."
		},
		"js-challenge-inheritance": {
			title: "JavaScript Challenge Solver Inheritance (The Missing Blueprint Link)",
			analogy: "A mechanic stripping down an automobile blueprint to make it simpler, but accidentally erasing the line connecting the steering column to the front wheel assembly. When the driver attempts to steer, the vehicle refuses to respond because the foundational inheritance link was discarded before the car was even built.",
			techFact: "When yt-dlp's external JavaScript challenge preprocessor stripped non-assignment expression statements from YouTube base.js player code, it dropped class inheritance helpers (g.z(Sub, Base)); subclasses never received prototype methods like addOnDisposeCallback, causing Deno to throw Uncaught TypeError during signature deciphering."
		},
		"vocal-harmonic-overtone-suppression": {
			title: "Vocal Harmonic Overtone Suppression (Single Singer, Single Melody)",
			analogy: "A court stenographer listening to an opera singer and accidentally typing out both the singer's fundamental vocal note and the acoustic room reverberations bouncing off the ceiling at the same time, producing a scrambled, stuttering transcript that alternates between two notes every millisecond.",
			techFact: "When human singers belt resonant notes, high-energy integer harmonics (3f0 at +19 semitones, 3rd harmonic relative to octave at +7 semitones) frequently trigger concurrent neural activations in Basic Pitch; identifying and filtering the harmonic overtone series preserves strictly monophonic continuity and prevents rapid legato chopping into 10ms micro-fragments."
		}

	};

	function initTechAnalogies() {
		window.initTechAnalogies = initTechAnalogies;
		var terms = document.querySelectorAll(".tech-term");
		if (!terms.length) return;

		var tooltip = document.getElementById("tech-tooltip");
		if (!tooltip) {
			tooltip = document.createElement("div");
			tooltip.id = "tech-tooltip";
			tooltip.className = "tech-tooltip";
			tooltip.setAttribute("role", "tooltip");
			tooltip.setAttribute("aria-hidden", "true");
			tooltip.innerHTML = [
				'<div class="tech-tooltip-header">',
				'  <div class="tech-tooltip-title-wrap">',
				'    <span class="tech-tooltip-icon" aria-hidden="true">&#128161;</span>',
				'    <strong class="tech-tooltip-title"></strong>',
				'  </div>',
				'  <span class="tech-tooltip-pill">Explanation</span>',
				'</div>',
				'<div class="tech-tooltip-analogy-box">',
				'  <span class="tech-tooltip-label">What it does:</span>',
				'  <p class="tech-tooltip-text"></p>',
				'</div>',
				'<div class="tech-tooltip-fact-box">',
				'  <span class="tech-tooltip-fact-label">A comparison:</span>',
				'  <p class="tech-tooltip-fact"></p>',
				'</div>'
			].join("");
			document.body.appendChild(tooltip);
		}

		var tipTitle = tooltip.querySelector(".tech-tooltip-title");
		var tipText = tooltip.querySelector(".tech-tooltip-text");
		var tipFact = tooltip.querySelector(".tech-tooltip-fact");

		var modal = document.getElementById("tech-modal");
		if (!modal) {
			modal = document.createElement("div");
			modal.id = "tech-modal";
			modal.className = "tech-modal-overlay";
			modal.setAttribute("role", "dialog");
			modal.setAttribute("aria-modal", "true");
			modal.setAttribute("aria-hidden", "true");
			modal.hidden = true;
			modal.innerHTML = [
				'<div class="tech-modal-backdrop" aria-hidden="true"></div>',
				'<div class="tech-modal-dialog">',
				'  <div class="tech-modal-header">',
				'    <div class="tech-modal-title-group">',
				'      <span class="tech-modal-icon" aria-hidden="true">&#128161;</span>',
				'      <h3 class="tech-modal-title"></h3>',
				'    </div>',
				'    <button type="button" class="tech-modal-close" aria-label="Close dialog">&times;</button>',
				'  </div>',
				'  <div class="tech-modal-body">',
				'    <div class="tech-modal-analogy-box">',
				'      <strong class="tech-modal-label">What it does:</strong>',
				'      <p class="tech-modal-text"></p>',
				'    </div>',
				'    <div class="tech-modal-fact-box">',
				'      <strong class="tech-modal-fact-label">A comparison:</strong>',
				'      <p class="tech-modal-fact"></p>',
				'    </div>',
				'  </div>',
				'  <div class="tech-modal-footer">',
				'    <button type="button" class="tech-modal-btn-dismiss">Got it! Return to content</button>',
				'  </div>',
				'</div>'
			].join("");
			document.body.appendChild(modal);
		}

		var modalTitle = modal.querySelector(".tech-modal-title");
		var modalText = modal.querySelector(".tech-modal-text");
		var modalFact = modal.querySelector(".tech-modal-fact");
		var modalClose = modal.querySelector(".tech-modal-close");
		var modalDismiss = modal.querySelector(".tech-modal-btn-dismiss");
		var modalBackdrop = modal.querySelector(".tech-modal-backdrop");

		var activeTarget = null;
		var hideTimer = null;

		function getEntry(el) {
			var key = el.getAttribute("data-term");
			if (!key) {
				var txt = (el.textContent || "").trim().toLowerCase();
				for (var k in TECH_ANALOGIES) {
					if (txt.indexOf(k) !== -1 || k.indexOf(txt) !== -1) {
						key = k;
						break;
					}
				}
			}
			return TECH_ANALOGIES[key] || null;
		}

		function showTooltip(el) {
			var entry = getEntry(el);
			if (!entry) return;

			clearTimeout(hideTimer);
			activeTarget = el;

			tipTitle.textContent = entry.title;
			tipText.textContent = entry.techFact;
			tipFact.textContent = entry.analogy;

			tooltip.classList.add("visible");
			tooltip.setAttribute("aria-hidden", "false");

			var rect = el.getBoundingClientRect();
			var tipWidth = tooltip.offsetWidth;
			var tipHeight = tooltip.offsetHeight;

			var top = rect.top + window.scrollY - tipHeight - 12;
			if (rect.top - tipHeight < 14) {
				top = rect.bottom + window.scrollY + 12;
			}

			var left = rect.left + window.scrollX + (rect.width / 2) - (tipWidth / 2);
			var maxLeft = window.innerWidth - tipWidth - 14;
			if (left < 14) left = 14;
			if (left > maxLeft) left = maxLeft;

			tooltip.style.top = Math.max(8, top) + "px";
			tooltip.style.left = left + "px";
		}

		function scheduleHide() {
			clearTimeout(hideTimer);
			hideTimer = setTimeout(function () {
				tooltip.classList.remove("visible");
				tooltip.setAttribute("aria-hidden", "true");
				activeTarget = null;
			}, 200);
		}

		function cancelHide() {
			clearTimeout(hideTimer);
		}

		if (!tooltip._analogyListeners) {
			tooltip._analogyListeners = true;
			tooltip.addEventListener("mouseenter", cancelHide);
			tooltip.addEventListener("mouseleave", scheduleHide);
		}

		function openModal(el) {
			var entry = getEntry(el);
			if (!entry) return;

			tooltip.classList.remove("visible");
			tooltip.setAttribute("aria-hidden", "true");

			modalTitle.textContent = entry.title;
			modalText.textContent = entry.techFact;
			modalFact.textContent = entry.analogy;

			modal.hidden = false;
			modal.setAttribute("aria-hidden", "false");
			requestAnimationFrame(function () {
				modal.classList.add("open");
				modalClose.focus();
			});
			activeTarget = el;
		}

		function closeModal() {
			modal.classList.remove("open");
			modal.setAttribute("aria-hidden", "true");
			setTimeout(function () {
				modal.hidden = true;
				if (activeTarget && typeof activeTarget.focus === "function") {
					activeTarget.focus();
				}
			}, 200);
		}

		if (!modal._analogyListeners) {
			modal._analogyListeners = true;
			modalClose.addEventListener("click", closeModal);
			modalDismiss.addEventListener("click", closeModal);
			modalBackdrop.addEventListener("click", closeModal);

			document.addEventListener("keydown", function (e) {
				if (e.key === "Escape") {
					if (!modal.hidden) closeModal();
					else scheduleHide();
				}
			});
		}

		terms.forEach(function (el) {
			if (el.getAttribute("data-analogy-bound")) return;
			el.setAttribute("data-analogy-bound", "true");
			if (!el.getAttribute("tabindex") && el.tagName !== "BUTTON" && el.tagName !== "A") {
				el.setAttribute("tabindex", "0");
				el.setAttribute("role", "button");
			}
			el.setAttribute("aria-haspopup", "dialog");

			el.addEventListener("mouseenter", function () {
				if (window.matchMedia("(hover: hover)").matches) {
					showTooltip(el);
				}
			});

			el.addEventListener("mouseleave", function () {
				if (window.matchMedia("(hover: hover)").matches) {
					scheduleHide();
				}
			});

			el.addEventListener("focus", function () {
				if (window.matchMedia("(hover: hover)").matches) {
					showTooltip(el);
				}
			});

			el.addEventListener("blur", function () {
				scheduleHide();
			});

			el.addEventListener("click", function (e) {
				e.preventDefault();
				openModal(el);
			});

			el.addEventListener("keydown", function (e) {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					openModal(el);
				}
			});
		});
	}


	function initTrafficGeo() {
		var geoTotalEl = document.getElementById("geo-total-visitors");
		if (!geoTotalEl) return;

		var centerVal = document.getElementById("donut-center-val");
		var centerSub = document.getElementById("donut-center-sub");
		var breakdownItems = document.querySelectorAll(".geo-breakdown-item");
		var donutSlices = document.querySelectorAll(".donut-slice");
		var geoLands = document.querySelectorAll(".geo-land");
		var svgMap = document.querySelector(".geo-svg-map");
		var resetBtn = document.getElementById("geo-map-reset-btn");
		var overlayResetBtn = document.getElementById("geo-map-overlay-reset");
		var geoMapStatus = document.getElementById("geo-map-status");

		var DEFAULT_VIEWBOX = [0, 15, 1000, 420];
		var REGION_VIEWBOXES = {
			"North America": [25, 15, 500, 210],
			"Europe": [340, 20, 381, 160],
			"Asia-Pacific": [420, 90, 702, 295],
			"Latin America": [50, 195, 524, 220],
			"Other / Unassigned": [255, 140, 607, 255]
		};

		var selectedRegion = null;
		var currentVb = DEFAULT_VIEWBOX.slice();
		var animId = null;

		function normalizeRegion(r) {
			if (!r) return "";
			var s = r.toLowerCase();
			if (s.indexOf("north") !== -1) return "North America";
			if (s.indexOf("europ") !== -1) return "Europe";
			if (s.indexOf("asia") !== -1 || s.indexOf("apac") !== -1) return "Asia-Pacific";
			if (s.indexOf("latin") !== -1 || s.indexOf("south") !== -1) return "Latin America";
			if (s.indexOf("other") !== -1 || s.indexOf("africa") !== -1 || s.indexOf("unassigned") !== -1) return "Other / Unassigned";
			return r;
		}

		function getSliceForRegion(normName) {
			return Array.from(donutSlices).find(function (s) {
				return normalizeRegion(s.getAttribute("data-region")) === normName;
			});
		}

		function animateViewBox(toVb, duration) {
			if (!svgMap) return;
			duration = duration || 450;
			if (animId) cancelAnimationFrame(animId);
			var startVb = currentVb.slice();
			var startTime = performance.now();

			function step(now) {
				var elapsed = now - startTime;
				var progress = Math.min(1, elapsed / duration);
				var ease = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;

				var cur = [
					startVb[0] + (toVb[0] - startVb[0]) * ease,
					startVb[1] + (toVb[1] - startVb[1]) * ease,
					startVb[2] + (toVb[2] - startVb[2]) * ease,
					startVb[3] + (toVb[3] - startVb[3]) * ease
				];
				currentVb = cur;
				svgMap.setAttribute("viewBox", cur[0].toFixed(2) + " " + cur[1].toFixed(2) + " " + cur[2].toFixed(2) + " " + cur[3].toFixed(2));

				if (progress < 1) {
					animId = requestAnimationFrame(step);
				} else {
					currentVb = toVb.slice();
					svgMap.setAttribute("viewBox", toVb.join(" "));
					animId = null;
				}
			}
			animId = requestAnimationFrame(step);
		}

		function highlightRegion(rawRegionName, optPct, optCount) {
			var normName = normalizeRegion(rawRegionName);
			var slice = getSliceForRegion(normName);
			var pct = optPct || (slice ? slice.getAttribute("data-pct") : "");
			var count = optCount || (slice ? slice.getAttribute("data-count") : "");

			if (centerVal && pct) centerVal.textContent = pct;
			if (centerSub) centerSub.textContent = normName === "Other / Unassigned" ? "Other / Africa" : normName;

			donutSlices.forEach(function (s) {
				if (normalizeRegion(s.getAttribute("data-region")) === normName) {
					s.classList.remove("dimmed");
					s.classList.add("hovered");
					s.style.opacity = "1";
				} else {
					s.classList.remove("hovered");
					s.classList.add("dimmed");
					s.style.opacity = "0.32";
				}
			});

			breakdownItems.forEach(function (b) {
				if (normalizeRegion(b.getAttribute("data-region")) === normName) {
					b.classList.add("active");
				} else {
					b.classList.remove("active");
				}
			});

			geoLands.forEach(function (l) {
				if (normalizeRegion(l.getAttribute("data-region")) === normName) {
					l.classList.add("land-hovered");
					l.classList.remove("land-dimmed");
				} else {
					l.classList.remove("land-hovered");
					l.classList.add("land-dimmed");
				}
			});
		}

		function applySelectedRegion(normName) {
			var slice = getSliceForRegion(normName);
			var pct = slice ? slice.getAttribute("data-pct") : "";
			var count = slice ? slice.getAttribute("data-count") : "";

			if (centerVal && pct) centerVal.textContent = pct;
			if (centerSub) centerSub.textContent = normName === "Other / Unassigned" ? "Other / Africa" : normName;

			donutSlices.forEach(function (s) {
				if (normalizeRegion(s.getAttribute("data-region")) === normName) {
					s.classList.remove("dimmed", "hovered");
					s.classList.add("expanded");
					s.style.opacity = "1";
				} else {
					s.classList.remove("expanded", "hovered");
					s.classList.add("dimmed");
					s.style.opacity = "0.32";
				}
			});

			breakdownItems.forEach(function (b) {
				if (normalizeRegion(b.getAttribute("data-region")) === normName) {
					b.classList.add("active");
				} else {
					b.classList.remove("active");
				}
			});

			geoLands.forEach(function (l) {
				if (normalizeRegion(l.getAttribute("data-region")) === normName) {
					l.classList.add("zoomed-active");
					l.classList.remove("land-dimmed", "land-hovered");
				} else {
					l.classList.remove("zoomed-active", "land-hovered");
					l.classList.add("land-dimmed");
				}
			});

			if (resetBtn) resetBtn.style.display = "inline-flex";
			if (overlayResetBtn) overlayResetBtn.style.display = "inline-flex";
			if (geoMapStatus) geoMapStatus.textContent = "Zoomed: " + (normName === "Other / Unassigned" ? "Other / Africa" : normName);
		}

		function resetHighlight() {
			if (selectedRegion) {
				applySelectedRegion(selectedRegion);
				return;
			}

			if (centerVal) centerVal.textContent = "100%";
			if (centerSub) centerSub.textContent = "Global";

			donutSlices.forEach(function (s) {
				s.classList.remove("dimmed", "hovered", "expanded");
				s.style.opacity = "1";
			});

			breakdownItems.forEach(function (b) {
				b.classList.remove("active");
			});

			geoLands.forEach(function (l) {
				l.classList.remove("land-hovered", "land-dimmed", "zoomed-active");
			});
		}

		function selectRegion(rawRegionName) {
			var normName = normalizeRegion(rawRegionName);
			if (selectedRegion === normName) {
				resetView();
				return;
			}

			selectedRegion = normName;
			applySelectedRegion(normName);

			var targetVb = REGION_VIEWBOXES[normName] || DEFAULT_VIEWBOX;
			animateViewBox(targetVb, 450);
		}

		function resetView() {
			selectedRegion = null;
			animateViewBox(DEFAULT_VIEWBOX, 420);

			if (resetBtn) resetBtn.style.display = "none";
			if (overlayResetBtn) overlayResetBtn.style.display = "none";
			if (geoMapStatus) geoMapStatus.textContent = "Natural Earth 110m Ingest";

			resetHighlight();
		}

		donutSlices.forEach(function (slice) {
			slice.addEventListener("mouseenter", function () {
				highlightRegion(slice.getAttribute("data-region"), slice.getAttribute("data-pct"), slice.getAttribute("data-count"));
			});
			slice.addEventListener("mouseleave", resetHighlight);
			slice.addEventListener("click", function (e) {
				e.stopPropagation();
				selectRegion(slice.getAttribute("data-region"));
			});
		});

		breakdownItems.forEach(function (item) {
			item.addEventListener("mouseenter", function () {
				var region = item.getAttribute("data-region");
				var slice = getSliceForRegion(normalizeRegion(region));
				highlightRegion(region, slice ? slice.getAttribute("data-pct") : "", slice ? slice.getAttribute("data-count") : "");
			});
			item.addEventListener("mouseleave", resetHighlight);
			item.addEventListener("click", function (e) {
				e.stopPropagation();
				selectRegion(item.getAttribute("data-region"));
			});
		});

		geoLands.forEach(function (land) {
			land.addEventListener("mouseenter", function () {
				highlightRegion(land.getAttribute("data-region"));
			});
			land.addEventListener("mouseleave", resetHighlight);
			land.addEventListener("click", function (e) {
				e.stopPropagation();
				selectRegion(land.getAttribute("data-region"));
			});
		});

		if (resetBtn) {
			resetBtn.addEventListener("click", function (e) {
				e.stopPropagation();
				resetView();
			});
		}

		if (overlayResetBtn) {
			overlayResetBtn.addEventListener("click", function (e) {
				e.stopPropagation();
				resetView();
			});
		}

		if (svgMap) {
			svgMap.addEventListener("click", function (e) {
				if (e.target.closest(".geo-land")) return;
				if (selectedRegion) {
					resetView();
				}
			});
		}

		document.addEventListener("keydown", function (e) {
			if (e.key === "Escape" && selectedRegion) {
				resetView();
			}
		});

		function makeDonutSlice(cx, cy, r_in, r_out, start_deg, end_deg, gap_deg) {
			gap_deg = gap_deg || 2.0;
			var s = (start_deg + gap_deg / 2) * (Math.PI / 180);
			var e = (end_deg - gap_deg / 2) * (Math.PI / 180);
			var large_arc = (end_deg - start_deg - gap_deg) > 180 ? 1 : 0;
			var x1 = cx + r_out * Math.cos(s);
			var y1 = cy + r_out * Math.sin(s);
			var x2 = cx + r_out * Math.cos(e);
			var y2 = cy + r_out * Math.sin(e);
			var x3 = cx + r_in * Math.cos(e);
			var y3 = cy + r_in * Math.sin(e);
			var x4 = cx + r_in * Math.cos(s);
			var y4 = cy + r_in * Math.sin(s);
			return "M " + x1.toFixed(2) + " " + y1.toFixed(2) +
				" A " + r_out + " " + r_out + " 0 " + large_arc + " 1 " + x2.toFixed(2) + " " + y2.toFixed(2) +
				" L " + x3.toFixed(2) + " " + y3.toFixed(2) +
				" A " + r_in + " " + r_in + " 0 " + large_arc + " 0 " + x4.toFixed(2) + " " + y4.toFixed(2) + " Z";
		}

		async function refreshGeo() {
			try {
				var geoUrl = "https://nucwol3-ssd.taile72a68.ts.net/website-chat/traffic-geo";
				var sessionReported = false;
				try {
					sessionReported = !!sessionStorage.getItem("portfolio_geo_reported");
				} catch (e) {}

				if (!sessionReported) {
					try {
						var traceRes = await fetch("/cdn-cgi/trace", { cache: "no-store" });
						if (traceRes.ok) {
							var traceTxt = await traceRes.text();
							var match = traceTxt.match(/^loc=([A-Za-z]{2})$/m);
							if (match && match[1]) {
								var visitorLoc = match[1].toUpperCase();
								geoUrl += "?loc=" + encodeURIComponent(visitorLoc) + "&session=1";
								try {
									sessionStorage.setItem("portfolio_geo_reported", visitorLoc);
								} catch (e) {}
							}
						}
					} catch (e) {}
				}

				var res = await fetch(geoUrl, { cache: "no-store" });
				if (!res.ok) return;
				var data = await res.json();
				if (!data || !data.regions || typeof data.total !== "number") return;

				var total = data.total;
				geoTotalEl.textContent = total.toLocaleString() + " Recorded Events";
				if (centerVal) centerVal.textContent = total.toLocaleString();
				if (centerSub) centerSub.textContent = "Requests";

				var regions = data.regions;
				var naCount = regions["North America"] || 0;
				var euCount = regions["Europe"] || 0;
				var apacCount = regions["Asia-Pacific"] || 0;
				var latamCount = regions["Latin America"] || 0;
				var otherCount = regions["Other"] || 0;

				var naPct = total > 0 ? Math.round((naCount / total) * 100) : 0;
				var euPct = total > 0 ? Math.round((euCount / total) * 100) : 0;
				var apacPct = total > 0 ? Math.round((apacCount / total) * 100) : 0;
				var latamPct = total > 0 ? Math.round((latamCount / total) * 100) : 0;
				var otherPct = Math.max(0, 100 - (naPct + euPct + apacPct + latamPct));

				var statNa = document.getElementById("stat-geo-na");
				if (statNa) statNa.innerHTML = naPct + '% <small style="font-weight:400;color:#64748b;">(' + naCount + ')</small>';
				var statEu = document.getElementById("stat-geo-eu");
				if (statEu) statEu.innerHTML = euPct + '% <small style="font-weight:400;color:#64748b;">(' + euCount + ')</small>';
				var statApac = document.getElementById("stat-geo-apac");
				if (statApac) statApac.innerHTML = apacPct + '% <small style="font-weight:400;color:#64748b;">(' + apacCount + ')</small>';
				var statLatam = document.getElementById("stat-geo-latam");
				if (statLatam) statLatam.innerHTML = latamPct + '% <small style="font-weight:400;color:#64748b;">(' + latamCount + ')</small>';
				var statOther = document.getElementById("stat-geo-other");
				if (statOther) statOther.innerHTML = otherPct + '% <small style="font-weight:400;color:#64748b;">(' + otherCount + ')</small>';

				var sliceDefs = [
					{ id: "donut-slice-na", pct: naPct, count: naCount, region: "North America" },
					{ id: "donut-slice-eu", pct: euPct, count: euCount, region: "Europe" },
					{ id: "donut-slice-apac", pct: apacPct, count: apacCount, region: "Asia-Pacific" },
					{ id: "donut-slice-latam", pct: latamPct, count: latamCount, region: "Latin America" },
					{ id: "donut-slice-other", pct: otherPct, count: otherCount, region: "Other / Unassigned" }
				];

				var currentAngle = -90;
				sliceDefs.forEach(function (item) {
					var el = document.getElementById(item.id);
					if (!el) return;
					var sliceSpan = (item.pct / 100) * 360;
					if (sliceSpan < 1) sliceSpan = 1;
					var nextAngle = currentAngle + sliceSpan;
					el.setAttribute("d", makeDonutSlice(85, 85, 46, 68, currentAngle, nextAngle, 2.0));
					el.setAttribute("data-pct", item.pct + "%");
					el.setAttribute("data-count", item.count);
					el.style.display = "";
					currentAngle = nextAngle;
				});

				if (selectedRegion) {
					applySelectedRegion(selectedRegion);
				}
			} catch (e) {}
		}

		refreshGeo();
		window.setInterval(refreshGeo, 45000);
	}

	function initWeatherWidget() {
		var weatherSec = document.getElementById("home-weather-section");
		if (!weatherSec) return;

		var DEFAULT_LOC = {
			name: "Allendale, MI",
			isDefault: true,
			lat: 42.9723,
			lon: -85.9536
		};

		var currentUnit = localStorage.getItem("portfolio_weather_unit") || "F";
		var currentLoc = DEFAULT_LOC;
		var savedLoc = localStorage.getItem("portfolio_weather_loc");
		if (savedLoc) {
			try {
				var parsed = JSON.parse(savedLoc);
				if (parsed && typeof parsed.lat === "number" && typeof parsed.lon === "number") {
					currentLoc = parsed;
				}
			} catch (e) {}
		}

		var cityLabel = document.getElementById("weather-city-label");
		var cityTag = document.getElementById("weather-loc-tag");
		var geoBtn = document.getElementById("weather-geo-btn");
		var geoBtnText = document.getElementById("weather-geo-btn-text");
		var unitToggle = document.getElementById("weather-unit-toggle");
		var unitFLabel = document.getElementById("unit-f-label");
		var unitCLabel = document.getElementById("unit-c-label");

		var currentTempEl = document.getElementById("weather-current-temp");
		var currentConditionEl = document.getElementById("weather-current-condition");
		var currentFeelsEl = document.getElementById("weather-current-feels");
		var currentIconEl = document.getElementById("weather-current-icon");
		var currentHiLowEl = document.getElementById("weather-current-hilow");
		var currentHumidityEl = document.getElementById("weather-current-humidity");
		var currentWindEl = document.getElementById("weather-current-wind");
		var currentPrecipEl = document.getElementById("weather-current-precip");

		var hourlyTrack = document.getElementById("weather-hourly-track");
		var dailyList = document.getElementById("weather-daily-list");

		var tabs = document.querySelectorAll(".weather-tab");
		var slides = document.querySelectorAll(".weather-slide");
		var dots = document.querySelectorAll(".weather-dot");
		var carousel = document.getElementById("weather-carousel");

		function updateLocationUI() {
			if (cityLabel) cityLabel.textContent = currentLoc.name;
			if (cityTag) {
				cityTag.textContent = currentLoc.isDefault ? "Default" : "Local";
				cityTag.style.color = currentLoc.isDefault ? "#0284c7" : "#10b981";
				cityTag.style.background = currentLoc.isDefault ? "#e0f2fe" : "#d1fae5";
			}
			if (geoBtnText) {
				geoBtnText.textContent = currentLoc.isDefault ? "Use My Location" : "Reset to Allendale";
			}
		}

		function updateUnitUI() {
			if (unitFLabel && unitCLabel) {
				if (currentUnit === "F") {
					unitFLabel.classList.add("active");
					unitCLabel.classList.remove("active");
				} else {
					unitFLabel.classList.remove("active");
					unitCLabel.classList.add("active");
				}
			}
		}

		function getWeatherInfo(code, isDay) {
			if (code === 0) return { label: isDay ? "Clear Sky" : "Clear Night", icon: isDay ? "sun" : "moon" };
			if (code === 1 || code === 2) return { label: "Partly Cloudy", icon: isDay ? "partly-cloudy" : "cloudy-night" };
			if (code === 3) return { label: "Overcast", icon: "cloudy" };
			if (code === 45 || code === 48) return { label: "Foggy", icon: "fog" };
			if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "drizzle" };
			if (code >= 61 && code <= 67) return { label: "Rain", icon: "rain" };
			if (code >= 71 && code <= 77) return { label: "Snow", icon: "snow" };
			if (code >= 80 && code <= 82) return { label: "Rain Showers", icon: "rain" };
			if (code >= 85 && code <= 86) return { label: "Snow Showers", icon: "snow" };
			if (code >= 95) return { label: "Thunderstorm", icon: "thunderstorm" };
			return { label: "Fair", icon: "sun" };
		}

		function getWeatherIconSvg(iconName, size) {
			size = size || 48;
			switch(iconName) {
				case "sun":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-sun" aria-hidden="true">' +
						'<circle cx="32" cy="32" r="14" fill="#f59e0b"/>' +
						'<g stroke="#fbbf24" stroke-width="3" stroke-linecap="round">' +
						'<line x1="32" y1="6" x2="32" y2="12"/>' +
						'<line x1="32" y1="52" x2="32" y2="58"/>' +
						'<line x1="6" y1="32" x2="12" y2="32"/>' +
						'<line x1="52" y1="32" x2="58" y2="32"/>' +
						'<line x1="13.6" y1="13.6" x2="17.8" y2="17.8"/>' +
						'<line x1="46.2" y1="46.2" x2="50.4" y2="50.4"/>' +
						'<line x1="13.6" y1="50.4" x2="17.8" y2="46.2"/>' +
						'<line x1="46.2" y1="17.8" x2="50.4" y2="13.6"/>' +
						'</g></svg>';
				case "moon":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-moon" aria-hidden="true">' +
						'<path d="M 40 12 A 22 22 0 1 1 20 48 A 18 18 0 0 0 40 12 Z" fill="#38bdf8" stroke="#7dd3fc" stroke-width="1.5"/>' +
						'<circle cx="48" cy="18" r="1.5" fill="#e0f2fe"/><circle cx="52" cy="30" r="1" fill="#e0f2fe"/>' +
						'</svg>';
				case "partly-cloudy":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-partly-cloudy" aria-hidden="true">' +
						'<circle cx="26" cy="24" r="11" fill="#f59e0b"/>' +
						'<g stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round">' +
						'<line x1="26" y1="6" x2="26" y2="10"/>' +
						'<line x1="12" y1="24" x2="16" y2="24"/>' +
						'<line x1="15" y1="13" x2="18" y2="16"/>' +
						'<line x1="37" y1="13" x2="34" y2="16"/>' +
						'</g>' +
						'<path d="M 24 48 A 12 12 0 0 1 24 28 A 15 15 0 0 1 48 26 A 11 11 0 0 1 56 40 A 9 9 0 0 1 52 48 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' +
						'</svg>';
				case "cloudy-night":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-cloudy-night" aria-hidden="true">' +
						'<path d="M 32 10 A 14 14 0 1 1 18 32 A 12 12 0 0 0 32 10 Z" fill="#38bdf8"/>' +
						'<path d="M 22 48 A 10 10 0 0 1 22 30 A 13 13 0 0 1 46 28 A 10 10 0 0 1 54 40 A 8 8 0 0 1 50 48 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
						'</svg>';
				case "cloudy":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-cloudy" aria-hidden="true">' +
						'<path d="M 18 38 A 10 10 0 0 1 26 22 A 14 14 0 0 1 48 24 A 10 10 0 0 1 54 36 A 8 8 0 0 1 50 44 L 18 44 A 6 6 0 0 1 18 38 Z" fill="#94a3b8"/>' +
						'<path d="M 14 48 A 9 9 0 0 1 20 34 A 13 13 0 0 1 42 34 A 9 9 0 0 1 48 44 A 7 7 0 0 1 44 50 L 14 50 A 5 5 0 0 1 14 48 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>' +
						'</svg>';
				case "fog":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-fog" aria-hidden="true">' +
						'<path d="M 16 30 A 10 10 0 0 1 24 16 A 14 14 0 0 1 44 18 A 9 9 0 0 1 50 28 Z" fill="#94a3b8" opacity="0.6"/>' +
						'<line x1="12" y1="36" x2="52" y2="36" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
						'<line x1="16" y1="42" x2="48" y2="42" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
						'<line x1="20" y1="48" x2="44" y2="48" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
						'</svg>';
				case "drizzle":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-drizzle" aria-hidden="true">' +
						'<path d="M 16 36 A 9 9 0 0 1 22 22 A 13 13 0 0 1 44 22 A 9 9 0 0 1 50 32 A 7 7 0 0 1 46 38 L 16 38 Z" fill="#94a3b8"/>' +
						'<line x1="22" y1="44" x2="20" y2="50" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
						'<line x1="32" y1="44" x2="30" y2="50" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
						'<line x1="42" y1="44" x2="40" y2="50" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
						'</svg>';
				case "rain":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-rain" aria-hidden="true">' +
						'<path d="M 16 32 A 10 10 0 0 1 24 18 A 14 14 0 0 1 46 18 A 10 10 0 0 1 52 30 A 8 8 0 0 1 48 36 L 16 36 Z" fill="#475569"/>' +
						'<line x1="20" y1="42" x2="16" y2="52" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
						'<line x1="30" y1="42" x2="26" y2="52" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
						'<line x1="40" y1="42" x2="36" y2="52" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
						'<line x1="50" y1="42" x2="46" y2="52" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
						'</svg>';
				case "snow":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-snow" aria-hidden="true">' +
						'<path d="M 16 32 A 10 10 0 0 1 24 18 A 14 14 0 0 1 46 18 A 10 10 0 0 1 52 30 A 8 8 0 0 1 48 36 L 16 36 Z" fill="#64748b"/>' +
						'<circle cx="20" cy="46" r="2" fill="#e0f2fe"/><circle cx="32" cy="48" r="2" fill="#e0f2fe"/><circle cx="44" cy="46" r="2" fill="#e0f2fe"/>' +
						'<circle cx="26" cy="54" r="1.5" fill="#e0f2fe"/><circle cx="38" cy="54" r="1.5" fill="#e0f2fe"/>' +
						'</svg>';
				case "thunderstorm":
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon svg-thunderstorm" aria-hidden="true">' +
						'<path d="M 16 30 A 10 10 0 0 1 24 16 A 14 14 0 0 1 46 16 A 10 10 0 0 1 52 28 A 8 8 0 0 1 48 34 L 16 34 Z" fill="#1e293b"/>' +
						'<polygon points="34,34 26,45 32,45 28,56 40,43 33,43" fill="#facc15" stroke="#eab308" stroke-width="1"/>' +
						'</svg>';
				default:
					return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" class="weather-svg-icon" aria-hidden="true">' +
						'<circle cx="32" cy="32" r="12" fill="#f59e0b"/>' +
						'</svg>';
			}
		}

		var WEATHER_CACHE_PREFIX = "portfolio_weather_cache_v1:";
		var WEATHER_CACHE_FRESH_MS = 15 * 60 * 1000;
		var WEATHER_CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1000;
		var weatherFetchInFlight = false;
		var weatherRetryTimer = null;
		var weatherRetryAttempt = 0;

		function weatherCacheKey(loc, unit) {
			return WEATHER_CACHE_PREFIX + Number(loc.lat).toFixed(3) + "," + Number(loc.lon).toFixed(3) + ":" + unit;
		}

		function isWeatherData(data) {
			return !!(data && data.current && data.daily &&
				Array.isArray(data.daily.temperature_2m_max) &&
				Array.isArray(data.daily.temperature_2m_min));
		}

		function readWeatherCache(key) {
			try {
				var parsed = JSON.parse(localStorage.getItem(key) || "null");
				if (!parsed || typeof parsed.savedAt !== "number" || !isWeatherData(parsed.data)) return null;
				if (Date.now() - parsed.savedAt > WEATHER_CACHE_MAX_AGE_MS) {
					localStorage.removeItem(key);
					return null;
				}
				return parsed;
			} catch (e) {
				return null;
			}
		}

		function writeWeatherCache(key, data) {
			try {
				localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data: data }));
			} catch (e) {}
		}

		function showWeatherFallback(status) {
			if (currentTempEl) currentTempEl.textContent = "--\u00B0";
			if (currentConditionEl) currentConditionEl.textContent = "Weather temporarily unavailable";
			if (currentFeelsEl) {
				currentFeelsEl.textContent = status === 429 ?
					"Open-Meteo is rate-limiting requests \u2014 retrying shortly." :
					"The forecast service did not answer \u2014 retrying shortly.";
			}
			if (currentIconEl) currentIconEl.innerHTML = getWeatherIconSvg("cloudy", 72);
			if (currentHiLowEl) currentHiLowEl.textContent = "H: --\u00B0 \u2022 L: --\u00B0";
			if (currentHumidityEl) currentHumidityEl.textContent = "--%";
			if (currentWindEl) currentWindEl.textContent = "--";
			if (currentPrecipEl) currentPrecipEl.textContent = "--";
			if (hourlyTrack) hourlyTrack.textContent = "Hourly forecast unavailable right now.";
			if (dailyList) dailyList.textContent = "Extended forecast unavailable right now.";
		}

		function scheduleWeatherRetry(status, retryAfterSeconds) {
			if (weatherRetryAttempt >= 3 || weatherRetryTimer) return;
			var delays = status === 429 ? [60, 180, 300] : [30, 90, 240];
			var delaySeconds = delays[weatherRetryAttempt];
			if (retryAfterSeconds > 0) {
				delaySeconds = Math.min(300, Math.max(delaySeconds, retryAfterSeconds));
			}
			weatherRetryAttempt += 1;
			weatherRetryTimer = window.setTimeout(function() {
				weatherRetryTimer = null;
				fetchWeather(true, true);
			}, delaySeconds * 1000);
		}

		function renderWeather(data, cachedAt) {
			if (!isWeatherData(data)) return false;
				var current = data.current;
				var hourly = data.hourly;
				var daily = data.daily;

				// 1. Current Hero
				var curTemp = Math.round(current.temperature_2m);
				if (currentTempEl) currentTempEl.textContent = curTemp + "°";
				var curFeels = Math.round(current.apparent_temperature);
				if (currentFeelsEl) {
					currentFeelsEl.textContent = "Feels like " + curFeels + "°" + currentUnit +
						(cachedAt ? " \u00B7 cached " + new Date(cachedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "");
				}

				var weatherInfo = getWeatherInfo(current.weather_code, current.is_day);
				if (currentConditionEl) currentConditionEl.textContent = weatherInfo.label;
				if (currentIconEl) currentIconEl.innerHTML = getWeatherIconSvg(weatherInfo.icon, 72);

				// Parameters
				var todayHigh = Math.round(daily.temperature_2m_max[0]);
				var todayLow = Math.round(daily.temperature_2m_min[0]);
				if (currentHiLowEl) currentHiLowEl.textContent = "H: " + todayHigh + "° • L: " + todayLow + "°";

				if (currentHumidityEl) currentHumidityEl.textContent = current.relative_humidity_2m + "%";
				if (currentWindEl) currentWindEl.textContent = Math.round(current.wind_speed_10m) + (currentUnit === "F" ? " mph" : " km/h");
				if (currentPrecipEl) currentPrecipEl.textContent = current.precipitation.toFixed(1) + (currentUnit === "F" ? " in" : " mm");

				// 2. 24-Hour Hourly Timeline
				if (hourlyTrack && hourly && hourly.time) {
					var nowIso = current.time.slice(0, 13);
					var startIdx = hourly.time.findIndex(function(t) { return t.slice(0, 13) === nowIso; });
					if (startIdx === -1) startIdx = 0;

					var hourlyHtml = "";
					var endIdx = Math.min(hourly.time.length, startIdx + 24);
					for (var i = startIdx; i < endIdx; i++) {
						var tStr = hourly.time[i];
						var hourNum = parseInt(tStr.slice(11, 13), 10);
						var ampm = hourNum >= 12 ? "PM" : "AM";
						var displayHour = hourNum % 12;
						if (displayHour === 0) displayHour = 12;
						var timeLabel = (i === startIdx) ? "Now" : (displayHour + " " + ampm);

						var hTemp = Math.round(hourly.temperature_2m[i]);
						var hCode = hourly.weather_code[i];
						var hIsDay = hourly.is_day ? hourly.is_day[i] : 1;
						var hInfo = getWeatherInfo(hCode, hIsDay);
						var hPrecip = hourly.precipitation_probability ? hourly.precipitation_probability[i] : 0;

						hourlyHtml += '<div class="weather-hourly-pill">' +
							'<span class="weather-hourly-time">' + timeLabel + '</span>' +
							'<div class="weather-hourly-icon">' + getWeatherIconSvg(hInfo.icon, 30) + '</div>' +
							'<strong class="weather-hourly-temp">' + hTemp + '°</strong>' +
							'<span class="weather-hourly-precip">' + (hPrecip > 0 ? ('💧 ' + hPrecip + '%') : '&nbsp;') + '</span>' +
							'</div>';
					}
					hourlyTrack.innerHTML = hourlyHtml;
				}

				// 3. 7-Day Extended Outlook
				if (dailyList && daily && daily.time) {
					var weekMin = Math.min.apply(null, daily.temperature_2m_min);
					var weekMax = Math.max.apply(null, daily.temperature_2m_max);
					var tempSpan = Math.max(1, weekMax - weekMin);

					var dailyHtml = "";
					var dayCount = Math.min(7, daily.time.length);
					var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

					for (var d = 0; d < dayCount; d++) {
						var dDate = new Date(daily.time[d] + "T12:00:00");
						var dayName = (d === 0) ? "Today" : dayNames[dDate.getDay()];
						var dCode = daily.weather_code[d];
						var dInfo = getWeatherInfo(dCode, 1);
						var dMin = Math.round(daily.temperature_2m_min[d]);
						var dMax = Math.round(daily.temperature_2m_max[d]);
						var dPrecip = daily.precipitation_probability_max ? daily.precipitation_probability_max[d] : 0;

						var leftPct = Math.round(((dMin - weekMin) / tempSpan) * 100);
						var widthPct = Math.max(12, Math.round(((dMax - dMin) / tempSpan) * 100));

						dailyHtml += '<div class="weather-daily-row">' +
							'<strong class="weather-daily-day">' + dayName + '</strong>' +
							'<div class="weather-daily-condition">' +
							'<div class="weather-daily-icon">' + getWeatherIconSvg(dInfo.icon, 22) + '</div>' +
							'<span>' + dInfo.label + '</span>' +
							'</div>' +
							'<span class="weather-daily-precip">' + (dPrecip > 0 ? ('💧 ' + dPrecip + '%') : '') + '</span>' +
							'<span class="weather-daily-min">' + dMin + '°</span>' +
							'<div class="weather-daily-bar-track">' +
							'<div class="weather-daily-bar-fill" style="margin-left:' + leftPct + '%; width:' + widthPct + '%;"></div>' +
							'</div>' +
							'<strong class="weather-daily-max">' + dMax + '°</strong>' +
							'</div>';
					}
					dailyList.innerHTML = dailyHtml;
				}
			return true;
		}

		async function fetchWeather(forceRefresh, isRetry) {
			if (!isRetry) {
				if (weatherRetryTimer) window.clearTimeout(weatherRetryTimer);
				weatherRetryTimer = null;
				weatherRetryAttempt = 0;
			}
			if (weatherFetchInFlight) return;

			var requestLoc = currentLoc;
			var requestUnit = currentUnit;
			var requestKey = weatherCacheKey(requestLoc, requestUnit);
			var cached = readWeatherCache(requestKey);
			var renderedCache = cached ? renderWeather(cached.data, cached.savedAt) : false;
			if (renderedCache && !forceRefresh && Date.now() - cached.savedAt < WEATHER_CACHE_FRESH_MS) {
				weatherRetryAttempt = 0;
				return;
			}

			weatherFetchInFlight = true;
			try {
				var tempUnitParam = requestUnit === "F" ? "fahrenheit" : "celsius";
				var windUnitParam = requestUnit === "F" ? "mph" : "kmh";
				var precipUnitParam = requestUnit === "F" ? "inch" : "mm";
				var url = "https://api.open-meteo.com/v1/forecast?latitude=" + requestLoc.lat +
					"&longitude=" + requestLoc.lon +
					"&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day" +
					"&hourly=temperature_2m,precipitation_probability,weather_code,is_day" +
					"&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
					"&temperature_unit=" + tempUnitParam +
					"&wind_speed_unit=" + windUnitParam +
					"&precipitation_unit=" + precipUnitParam +
					"&timezone=auto";

				var res = await fetch(url, { cache: "no-store" });
				if (!res.ok) {
					if (!renderedCache) showWeatherFallback(res.status);
					if (res.status === 429 || res.status >= 500) {
						var retryAfter = parseInt(res.headers.get("Retry-After") || "0", 10);
						scheduleWeatherRetry(res.status, isNaN(retryAfter) ? 0 : retryAfter);
					}
					return;
				}
				var data = await res.json();
				if (!isWeatherData(data)) throw new Error("Incomplete weather response");
				writeWeatherCache(requestKey, data);
				weatherRetryAttempt = 0;
				if (weatherCacheKey(currentLoc, currentUnit) === requestKey) {
					renderWeather(data, null);
				}
			} catch (e) {
				if (!renderedCache) showWeatherFallback(0);
				scheduleWeatherRetry(0, 0);
			} finally {
				weatherFetchInFlight = false;
				if (weatherCacheKey(currentLoc, currentUnit) !== requestKey) {
					fetchWeather();
				}
			}
		}

		// Tab and slide switching
		function setActiveSlide(index) {
			tabs.forEach(function(t, i) {
				var isActive = (i === index);
				t.classList.toggle("active", isActive);
				t.setAttribute("aria-selected", isActive ? "true" : "false");
			});
			slides.forEach(function(s, i) {
				s.classList.toggle("active", i === index);
			});
			dots.forEach(function(d, i) {
				d.classList.toggle("active", i === index);
			});

			if (carousel && window.innerWidth <= 860) {
				carousel.scrollTo({
					left: index * carousel.offsetWidth,
					behavior: "smooth"
				});
			}
		}

		tabs.forEach(function(tab, idx) {
			tab.addEventListener("click", function() {
				setActiveSlide(idx);
			});
		});

		dots.forEach(function(dot, idx) {
			dot.addEventListener("click", function() {
				setActiveSlide(idx);
			});
		});

		if (carousel) {
			var isScrolling = null;
			carousel.addEventListener("scroll", function() {
				if (window.innerWidth > 860) return;
				window.clearTimeout(isScrolling);
				isScrolling = setTimeout(function() {
					var slideWidth = carousel.offsetWidth || 1;
					var activeIdx = Math.round(carousel.scrollLeft / slideWidth);
					activeIdx = Math.max(0, Math.min(2, activeIdx));
					dots.forEach(function(d, i) {
						d.classList.toggle("active", i === activeIdx);
					});
					tabs.forEach(function(t, i) {
						var isActive = (i === activeIdx);
						t.classList.toggle("active", isActive);
						t.setAttribute("aria-selected", isActive ? "true" : "false");
					});
				}, 60);
			});
		}


		// Swipe and drag support for weather carousel
		if (carousel) {
			var touchStartX = 0;
			var touchStartY = 0;
			var isDragging = false;
			var currentActiveIndex = 0;

			carousel.addEventListener("touchstart", function(e) {
				if (e.touches && e.touches.length === 1) {
					touchStartX = e.touches[0].clientX;
					touchStartY = e.touches[0].clientY;
				}
			}, { passive: true });

			carousel.addEventListener("touchend", function(e) {
				if (!touchStartX) return;
				var touchEndX = e.changedTouches[0].clientX;
				var touchEndY = e.changedTouches[0].clientY;
				var diffX = touchEndX - touchStartX;
				var diffY = touchEndY - touchStartY;

				if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
					// Read active slide index
					slides.forEach(function(s, idx) {
						if (s.classList.contains("active")) currentActiveIndex = idx;
					});
					if (diffX < 0) {
						setActiveSlide(Math.min(2, currentActiveIndex + 1));
					} else {
						setActiveSlide(Math.max(0, currentActiveIndex - 1));
					}
				}
				touchStartX = 0;
				touchStartY = 0;
			}, { passive: true });

			carousel.addEventListener("mousedown", function(e) {
				if (e.target.closest("button") || e.target.closest("a")) return;
				isDragging = true;
				touchStartX = e.clientX;
				touchStartY = e.clientY;
			});

			window.addEventListener("mouseup", function(e) {
				if (!isDragging) return;
				isDragging = false;
				var diffX = e.clientX - touchStartX;
				var diffY = e.clientY - touchStartY;
				if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
					slides.forEach(function(s, idx) {
						if (s.classList.contains("active")) currentActiveIndex = idx;
					});
					if (diffX < 0) {
						setActiveSlide(Math.min(2, currentActiveIndex + 1));
					} else {
						setActiveSlide(Math.max(0, currentActiveIndex - 1));
					}
				}
				touchStartX = 0;
			});
		}

		// Geolocation toggle & reverse geocode
		if (geoBtn) {
			geoBtn.addEventListener("click", function() {
				if (!currentLoc.isDefault) {
					// Reset to Allendale
					currentLoc = DEFAULT_LOC;
					localStorage.removeItem("portfolio_weather_loc");
					updateLocationUI();
					fetchWeather();
					return;
				}

				if (!navigator.geolocation) {
					alert("Geolocation is not supported by your browser.");
					return;
				}

				if (geoBtnText) geoBtnText.textContent = "Locating...";

				navigator.geolocation.getCurrentPosition(
					async function(pos) {
						var lat = pos.coords.latitude;
						var lon = pos.coords.longitude;
						var cityName = "Local Coordinates";

						try {
							var geoUrl = "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=en";
							var geoRes = await fetch(geoUrl);
							if (geoRes.ok) {
								var geoData = await geoRes.json();
								var city = geoData.locality || geoData.city || geoData.principalSubdivision;
								var state = geoData.principalSubdivisionCode ? geoData.principalSubdivisionCode.split("-").pop() : (geoData.countryCode || "");
								if (city) {
									cityName = city + (state ? (", " + state) : "");
								}
							}
						} catch(err) {}

						currentLoc = {
							name: cityName,
							isDefault: false,
							lat: lat,
							lon: lon
						};
						localStorage.setItem("portfolio_weather_loc", JSON.stringify(currentLoc));
						updateLocationUI();
						fetchWeather();
					},
					function(err) {
						updateLocationUI();
						if (cityTag) {
							cityTag.textContent = "Denied";
							cityTag.style.color = "#ef4444";
							cityTag.style.background = "#fee2e2";
							setTimeout(function() {
								updateLocationUI();
							}, 3500);
						}
					},
					{ timeout: 10000, maximumAge: 300000 }
				);
			});
		}

		// Unit toggle (°F / °C)
		if (unitToggle) {
			unitToggle.addEventListener("click", function() {
				currentUnit = currentUnit === "F" ? "C" : "F";
				localStorage.setItem("portfolio_weather_unit", currentUnit);
				updateUnitUI();
				fetchWeather();
			});
		}

		updateLocationUI();
		updateUnitUI();
		fetchWeather();
		window.setInterval(fetchWeather, 900000); // 15 min interval; fresh cache skips the network
	}


	function initPageLoadTachometer() {
		var cluster = document.getElementById("home-instrument-cluster") || document.getElementById("home-tachometer-cluster");
		if (!cluster) return;

		var needle = document.getElementById("tach-needle-group");
		var mphDisplay = document.getElementById("tach-mph-val");
		var curDisplay = document.getElementById("tach-current-ms");
		var distDisplay = document.getElementById("tach-dist-val");
		var lightDisplay = document.getElementById("tach-light-pct");
		var recDisplay = document.getElementById("tach-record-ms");
		var statusBadge = document.getElementById("tach-status-badge");
		var newRecordBadge = document.getElementById("tach-new-record-badge");
		var countDisplay = document.getElementById("tach-visits-count");
		var revBtn = document.getElementById("tach-rev-btn");

		var STORAGE_RECORD_KEY = "vanek_tach_fastest_record_ms";
		var STORAGE_COUNT_KEY = "vanek_tach_load_count";
		var DIST_MILES = 2485; // Continental fiber round-trip loop in miles

		var savedRecord = parseInt(localStorage.getItem(STORAGE_RECORD_KEY), 10);
		var visitCount = parseInt(localStorage.getItem(STORAGE_COUNT_KEY), 10) || 0;
		visitCount += 1;
		localStorage.setItem(STORAGE_COUNT_KEY, visitCount);
		if (countDisplay) countDisplay.textContent = visitCount;

		if (savedRecord && !isNaN(savedRecord) && savedRecord > 0) {
			var initSec = Math.max(0.004, savedRecord / 1000);
			var initMph = Math.round(DIST_MILES / (initSec / 3600));
			var initMillionMph = Math.min(670, Math.max(8, Math.round(initMph / 1000000)));
			if (recDisplay) recDisplay.textContent = initMillionMph + "M MPH (" + savedRecord + " ms)";
		} else {
			if (recDisplay) recDisplay.textContent = "-- M MPH";
		}

		function mapMphToDegrees(millionMph) {
			// Sweep from -110deg (0 M MPH) to +110deg (600M+ MPH)
			var maxMph = 600;
			var clamped = Math.max(0, Math.min(millionMph, maxMph));
			var pct = clamped / maxMph;
			return -110 + (pct * 220);
		}

		function applySpeedReading(ms, isInteractive) {
			var elapsedSec = Math.max(0.004, ms / 1000);
			var speedMph = Math.round(DIST_MILES / (elapsedSec / 3600));
			// Physical speed of light c = 670,616,629 MPH; typical silica glass fiber velocity is ~67% c (~449,300,000 MPH)
			var millionMph = Math.min(670, Math.max(8, Math.round(speedMph / 1000000)));
			var pctLight = Math.min(99, Math.max(5, Math.round((speedMph / 670616629) * 100)));

			var deg = mapMphToDegrees(millionMph);
			if (needle) {
				needle.style.transform = "rotate(" + deg + "deg)";
			}
			if (mphDisplay) {
				mphDisplay.textContent = millionMph;
			}
			if (curDisplay) {
				curDisplay.textContent = ms + " ms";
			}
			if (distDisplay) {
				distDisplay.textContent = "~" + DIST_MILES.toLocaleString() + " miles";
			}
			if (lightDisplay) {
				lightDisplay.textContent = pctLight + "% c";
			}

			if (statusBadge) {
				statusBadge.className = "tach-badge";
				if (ms <= 25 || millionMph >= 350) {
					statusBadge.classList.add("zone-green");
					statusBadge.textContent = "⚡ " + pctLight + "% Light Speed (" + millionMph + "M MPH)";
				} else if (ms <= 100 || millionMph >= 90) {
					statusBadge.classList.add("zone-yellow");
					statusBadge.textContent = "🚀 High Velocity (" + millionMph + "M MPH)";
				} else {
					statusBadge.classList.add("zone-red");
					statusBadge.textContent = "⚠️ Cruising (" + millionMph + "M MPH)";
				}
			}

			var currentBest = parseInt(localStorage.getItem(STORAGE_RECORD_KEY), 10);
			if (!currentBest || isNaN(currentBest) || ms < currentBest) {
				localStorage.setItem(STORAGE_RECORD_KEY, ms);
				if (recDisplay) recDisplay.textContent = millionMph + "M MPH (" + ms + " ms)";
				if (newRecordBadge) {
					newRecordBadge.hidden = false;
				}
			} else {
				var recSec = Math.max(0.004, currentBest / 1000);
				var recMph = Math.round(DIST_MILES / (recSec / 3600));
				var recMillionMph = Math.min(670, Math.max(8, Math.round(recMph / 1000000)));
				if (recDisplay) recDisplay.textContent = recMillionMph + "M MPH (" + currentBest + " ms)";
				if (newRecordBadge && !isInteractive) newRecordBadge.hidden = true;
			}
		}

		function measurePageLoad() {
			var loadMs = 0;
			try {
				var navEntries = window.performance && performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
				if (navEntries && navEntries.length > 0) {
					var nav = navEntries[0];
					if (nav.loadEventEnd > 0) {
						loadMs = Math.round(nav.loadEventEnd - nav.startTime);
					} else if (nav.domContentLoadedEventEnd > 0) {
						loadMs = Math.round(nav.domContentLoadedEventEnd - nav.startTime);
					} else if (nav.responseEnd > 0) {
						loadMs = Math.round(nav.responseEnd - nav.startTime);
					}
				}
				if (loadMs <= 0 && window.performance && performance.timing) {
					var t = performance.timing;
					if (t.loadEventEnd > 0) {
						loadMs = Math.max(1, Math.round(t.loadEventEnd - t.navigationStart));
					} else if (t.domContentLoadedEventEnd > 0) {
						loadMs = Math.max(1, Math.round(t.domContentLoadedEventEnd - t.navigationStart));
					}
				}
			} catch (e) {}

			if (loadMs <= 0) {
				loadMs = Math.round(performance.now());
			}

			setTimeout(function() {
				applySpeedReading(loadMs, false);
			}, 300);
		}

		if (document.readyState === "complete") {
			setTimeout(measurePageLoad, 100);
		} else {
			window.addEventListener("load", function() {
				setTimeout(measurePageLoad, 100);
			});
		}

		if (revBtn) {
			revBtn.addEventListener("click", function() {
				if (revBtn.disabled) return;
				revBtn.disabled = true;
				if (newRecordBadge) newRecordBadge.hidden = true;
				if (needle) {
					needle.style.transform = "rotate(105deg)";
				}
				var start = performance.now();
				fetch(window.location.href + "?tach=" + Date.now(), { method: "HEAD", cache: "no-store" })
					.then(function() {
						var pingMs = Math.max(8, Math.round(performance.now() - start));
						setTimeout(function() {
							applySpeedReading(pingMs, true);
						}, 350);
					})
					.catch(function() {
						var fallbackMs = Math.max(15, Math.round(performance.now() - start));
						setTimeout(function() {
							applySpeedReading(fallbackMs, true);
						}, 350);
					});

				var cooldown = 3;
				revBtn.textContent = "Revving (" + cooldown + "s)";
				var timer = setInterval(function () {
					cooldown--;
					if (cooldown <= 0) {
						clearInterval(timer);
						revBtn.disabled = false;
						revBtn.textContent = "Rev Dial";
					} else {
						revBtn.textContent = "Revving (" + cooldown + "s)";
					}
				}, 1000);
			});
		}
	}


	function initOsTracker() {
        var panel = document.getElementById('home-os-tracker');
        if (panel && window.PortfolioReleases) window.PortfolioReleases.mount(panel);
    }


	function initCockpitCluster() {
		// 1. Tachometer Controller
		initPageLoadTachometer();

		// 2. Analog Odometer Drum Roll Controller
		initAnalogOdometer();

		// 3. Tailscale Speedometer Latency Controller
		initTailscaleSpeedometer();
	}

	function initAnalogOdometer() {
		var odoGroup = document.getElementById("odometer-drum-group");
		if (!odoGroup) return;

		// Corpus counts are served live by the gateway at /website-chat/corpus
		// (refreshed nightly after the 3:00 AM Drive sync from the actual
		// Vertex AI Search datastore counts). The constants below are the
		// last-known values (verified Dec 3, 2026) used only if the fetch
		// fails, so the card never renders blank or stale-frozen again.
		var FALLBACK_COUNTS = { classes: 1707, knowledge_base: 712, total: 2419 };

		function applyCorpusCounts(counts) {
			var tripA = document.getElementById("trip-a-number");
			var tripB = document.getElementById("trip-b-number");
			if (tripA) tripA.textContent = Number(counts.classes).toLocaleString("en-US");
			if (tripB) tripB.textContent = Number(counts.knowledge_base).toLocaleString("en-US");

			var str = String(counts.total).padStart(6, "0");

			// Animate rolling up each digit with mechanical delay
			var digitIds = ["odo-d5", "odo-d4", "odo-d3", "odo-d2", "odo-d1", "odo-d0"];
			digitIds.forEach(function (id, idx) {
				var el = document.getElementById(id);
				if (el) {
					var finalDigit = str[idx];
					// Start at 0, then roll into target digit
					el.textContent = "0";
					setTimeout(function () {
						el.style.transform = "translateY(-6px)";
						setTimeout(function () {
							el.textContent = finalDigit;
							el.style.transform = "translateY(0)";
						}, 180 + (idx * 60));
					}, 200 + (idx * 80));
				}
			});
		}

		fetch("https://nucwol3-ssd.taile72a68.ts.net/website-chat/corpus", { cache: "no-store" })
			.then(function (res) {
				if (!res.ok) throw new Error("corpus counts unavailable");
				return res.json();
			})
			.then(function (data) {
				if (typeof data.total !== "number" || typeof data.classes !== "number" || typeof data.knowledge_base !== "number") {
					throw new Error("corpus counts malformed");
				}
				applyCorpusCounts(data);
			})
			.catch(function () {
				applyCorpusCounts(FALLBACK_COUNTS);
			});
	}

	function initTailscaleSpeedometer() {
		var needle = document.getElementById("speedo-needle-group");
		var mphDisplay = document.getElementById("speedo-mph-val");
		var msDisplay = document.getElementById("speedo-ms-display");
		var statusBadge = document.getElementById("speedo-status-badge");
		var testBtn = document.getElementById("speedo-test-btn");
		var arcActive = document.getElementById("speedo-arc-active");

		if (!mphDisplay) return;

		function mapMphToDegrees(mph) {
			// Sweep from -110deg (0 MPH) to +110deg (120 MPH)
			var maxMph = 120;
			var clamped = Math.max(0, Math.min(mph, maxMph));
			var pct = clamped / maxMph;
			return -110 + (pct * 220);
		}

		function pingToMph(pingMs) {
			// Sub-15ms = 115-120 MPH (Autobahn speed)
			// 25ms = ~90 MPH
			// 50ms = ~70 MPH
			// 100ms = ~45 MPH
			// 250ms+ = ~20-25 MPH
			if (pingMs <= 10) return 120;
			var speed = Math.round(120 * Math.pow(10 / Math.max(10, pingMs), 0.42));
			return Math.max(8, Math.min(120, speed));
		}

		function applySpeedoReading(pingMs) {
			var mph = pingToMph(pingMs);
			var deg = mapMphToDegrees(mph);

			if (needle) {
				needle.style.transform = "rotate(" + deg + "deg)";
			}
			if (arcActive) {
				var fraction = Math.max(0, Math.min(1, mph / 120));
				var offset = Math.round(288 * (1 - fraction));
				arcActive.style.strokeDashoffset = String(offset);
			}
			if (mphDisplay) {
				mphDisplay.textContent = mph;
			}
			if (msDisplay) {
				msDisplay.textContent = pingMs + " ms RTT";
			}
			if (statusBadge) {
				if (mph >= 85) {
					statusBadge.textContent = "⚡ Line-Rate (" + mph + " MPH)";
					statusBadge.style.color = "#047857";
					statusBadge.style.background = "#d1fae5";
				} else if (mph >= 50) {
					statusBadge.textContent = "🚀 High Speed (" + mph + " MPH)";
					statusBadge.style.color = "#0284c7";
					statusBadge.style.background = "#e0f2fe";
				} else {
					statusBadge.textContent = "Cruising (" + mph + " MPH)";
					statusBadge.style.color = "#b45309";
					statusBadge.style.background = "#fef3c7";
				}
			}
		}

		function testMeshLatency() {
			var start = performance.now();
			var testUrl = "https://nucwol3-ssd.taile72a68.ts.net/website-chat/stats?t=" + Date.now();

			// Initial rev needle
			if (needle) needle.style.transform = "rotate(-110deg)";

			var controller = new AbortController();
			var timeoutId = setTimeout(function () { controller.abort(); }, 4000);

			fetch(testUrl, { method: "GET", cache: "no-store", signal: controller.signal })
				.then(function (res) {
					clearTimeout(timeoutId);
					var rtt = Math.max(8, Math.round(performance.now() - start));
					setTimeout(function () { applySpeedoReading(rtt); }, 200);
				})
				.catch(function () {
					clearTimeout(timeoutId);
					// Fallback probe against origin
					var fallbackStart = performance.now();
					fetch(window.location.origin + "/favicon.ico?p=" + Date.now(), { method: "HEAD", cache: "no-store" })
						.then(function () {
							var rtt = Math.max(12, Math.round(performance.now() - fallbackStart));
							setTimeout(function () { applySpeedoReading(rtt); }, 200);
						})
						.catch(function () {
							setTimeout(function () { applySpeedoReading(45); }, 200);
						});
				});
		}

		// Initial benchmark after page settles
		setTimeout(testMeshLatency, 400);

		if (testBtn) {
			testBtn.addEventListener("click", function () {
				if (testBtn.disabled) return;
				testBtn.disabled = true;
				if (needle) needle.style.transform = "rotate(100deg)";
				setTimeout(function () {
					testMeshLatency();
				}, 200);

				var cooldown = 4;
				testBtn.textContent = "Cooldown (" + cooldown + "s)";
				var timer = setInterval(function () {
					cooldown--;
					if (cooldown <= 0) {
						clearInterval(timer);
						testBtn.disabled = false;
						testBtn.textContent = "Ping Mesh";
					} else {
						testBtn.textContent = "Cooldown (" + cooldown + "s)";
					}
				}, 1000);
			});
		}
	}


	// ==========================================================================
	// Interactive Navbar: Fluid Plasma Wave Aura (Electric Glow)
	// ==========================================================================
	function initNavPlasmaWaves() {
		var nav = document.querySelector("nav.tablet-desktop");
		if (!nav) return;

		// Clean up any old canvas if present
		var oldCanvas = document.getElementById("nav-kinetic-canvas");
		if (oldCanvas && oldCanvas.parentNode) {
			oldCanvas.parentNode.removeChild(oldCanvas);
		}

		var canvas = document.createElement("canvas");
		canvas.id = "nav-plasma-canvas";
		canvas.className = "nav-plasma-canvas";
		canvas.setAttribute("aria-hidden", "true");
		canvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;";
		nav.insertBefore(canvas, nav.firstChild);

		var ctx = canvas.getContext("2d");
		if (!ctx) return;

		var width = 0;
		var height = 0;
		var plasmaX = 300;
		var plasmaY = 28;
		var currentX = plasmaX;
		var currentY = plasmaY;
		var hasInteracted = false;
		var isWindowActive = true;

		function resizeCanvas() {
			var rect = nav.getBoundingClientRect();
			width = rect.width;
			// Constrain height on mobile so drawer expansion never stretches canvas
			var isNavOpen = nav.classList.contains("nav-open");
			height = isNavOpen ? 56 : (rect.height || 56);
			canvas.width = width;
			canvas.height = height;
			if (!hasInteracted) {
				plasmaX = width / 2;
				plasmaY = height / 2;
				currentX = plasmaX;
				currentY = plasmaY;
			}
		}

		resizeCanvas();
		window.addEventListener("resize", resizeCanvas, { passive: true });

		// Desktop mouse movement
		nav.addEventListener("mousemove", function (e) {
			var rect = nav.getBoundingClientRect();
			plasmaX = e.clientX - rect.left;
			plasmaY = Math.min(e.clientY - rect.top, 56);
			hasInteracted = true;
		});

		// Mobile touch handling: tracks finger smoothly and REMEMBERS last location on release
		nav.addEventListener("touchstart", function (e) {
			if (e.touches && e.touches[0]) {
				var rect = nav.getBoundingClientRect();
				plasmaX = e.touches[0].clientX - rect.left;
				plasmaY = Math.min(e.touches[0].clientY - rect.top, 56);
				hasInteracted = true;
			}
		}, { passive: true });

		nav.addEventListener("touchmove", function (e) {
			if (e.touches && e.touches[0]) {
				var rect = nav.getBoundingClientRect();
				plasmaX = e.touches[0].clientX - rect.left;
				plasmaY = Math.min(e.touches[0].clientY - rect.top, 56);
				hasInteracted = true;
			}
		}, { passive: true });

		// On touchend: does NOT scatter! Remembers plasmaX and plasmaY right where the finger left off.

		document.addEventListener("visibilitychange", function () {
			isWindowActive = !document.hidden;
		});

		// Smooth 60fps Plasma Animation Loop
		function renderPlasma() {
			if (!isWindowActive) {
				requestAnimationFrame(renderPlasma);
				return;
			}

			// Fluid lerp tracking
			currentX += (plasmaX - currentX) * 0.08;
			currentY += (plasmaY - currentY) * 0.08;

			ctx.clearRect(0, 0, width, height);

			var t = performance.now() * 0.0022;

			// 1. Ambient Radial Plasma Core Glow (Synchronized with active seasonal theme!)
			var isChristmas = document.body.classList.contains("christmas-theme");
			var isThanksgiving = document.body.classList.contains("thanksgiving-theme");
			var isValentines = document.body.classList.contains("valentines-theme");

			var coreRadius = 140;
			var grad = ctx.createRadialGradient(currentX, currentY, 0, currentX, currentY, coreRadius);

			if (isChristmas) {
				grad.addColorStop(0, "rgba(239, 68, 68, 0.38)"); // festive ruby red
				grad.addColorStop(0.35, "rgba(34, 197, 94, 0.24)"); // evergreen mint
				grad.addColorStop(0.7, "rgba(234, 179, 8, 0.12)"); // holiday gold
			} else if (isThanksgiving) {
				grad.addColorStop(0, "rgba(245, 158, 11, 0.40)"); // harvest amber
				grad.addColorStop(0.35, "rgba(217, 119, 6, 0.25)"); // autumn bronze
				grad.addColorStop(0.7, "rgba(180, 83, 9, 0.12)"); // warm pumpkin
			} else if (isValentines) {
				grad.addColorStop(0, "rgba(244, 63, 94, 0.40)"); // rose ruby
				grad.addColorStop(0.35, "rgba(236, 72, 153, 0.26)"); // blush pink
				grad.addColorStop(0.7, "rgba(251, 113, 133, 0.12)"); // soft blossom
			} else {
				grad.addColorStop(0, "rgba(56, 189, 248, 0.35)"); // electric cyan
				grad.addColorStop(0.35, "rgba(139, 92, 246, 0.22)"); // plasma violet
				grad.addColorStop(0.7, "rgba(2, 132, 199, 0.10)"); // sapphire blue
			}
			grad.addColorStop(1, "rgba(0, 0, 0, 0)"); // transparent

			ctx.fillStyle = grad;
			ctx.beginPath();
			ctx.arc(currentX, currentY, coreRadius, 0, Math.PI * 2);
			ctx.fill();

			// 2. Harmonic Undulating Plasma Wave Rings
			var rings;
			if (isChristmas) {
				rings = [
					{ baseR: 26, speed: 2.2, color: "rgba(239, 68, 68, 0.60)", width: 1.6 },
					{ baseR: 54, speed: 1.6, color: "rgba(34, 197, 94, 0.45)", width: 1.3 },
					{ baseR: 88, speed: 1.2, color: "rgba(250, 204, 21, 0.30)", width: 1.0 }
				];
			} else if (isThanksgiving) {
				rings = [
					{ baseR: 26, speed: 2.2, color: "rgba(245, 158, 11, 0.60)", width: 1.6 },
					{ baseR: 54, speed: 1.6, color: "rgba(217, 119, 6, 0.45)", width: 1.3 },
					{ baseR: 88, speed: 1.2, color: "rgba(220, 38, 38, 0.30)", width: 1.0 }
				];
			} else if (isValentines) {
				rings = [
					{ baseR: 26, speed: 2.2, color: "rgba(244, 63, 94, 0.60)", width: 1.6 },
					{ baseR: 54, speed: 1.6, color: "rgba(236, 72, 153, 0.45)", width: 1.3 },
					{ baseR: 88, speed: 1.2, color: "rgba(253, 164, 175, 0.30)", width: 1.0 }
				];
			} else {
				rings = [
					{ baseR: 26, speed: 2.2, color: "rgba(56, 189, 248, 0.55)", width: 1.6 },
					{ baseR: 54, speed: 1.6, color: "rgba(168, 85, 247, 0.40)", width: 1.3 },
					{ baseR: 88, speed: 1.2, color: "rgba(16, 185, 129, 0.25)", width: 1.0 }
				];
			}

			for (var r = 0; r < rings.length; r++) {
				var ring = rings[r];
				var pulse = 1 + 0.12 * Math.sin(t * 1.8 + r * 1.4);
				var rEff = ring.baseR * pulse;

				ctx.beginPath();
				var steps = 36;
				for (var s = 0; s <= steps; s++) {
					var angle = (s / steps) * Math.PI * 2;
					var distortion = 3.5 * Math.sin(5 * angle + t * ring.speed + r) + 2.0 * Math.cos(3 * angle - t * 1.5);
					var radius = rEff + distortion;
					var px = currentX + Math.cos(angle) * radius;
					var py = currentY + Math.sin(angle) * radius;
					if (s === 0) {
						ctx.moveTo(px, py);
					} else {
						ctx.lineTo(px, py);
					}
				}
				ctx.closePath();
				ctx.strokeStyle = ring.color;
				ctx.lineWidth = ring.width;
				ctx.stroke();
			}

			// 3. Subtle Horizontal Energy Wave Filament along top/bottom
			ctx.beginPath();
			var filamentY = height - 1;
			ctx.moveTo(0, filamentY);
			for (var x = 0; x <= width; x += 15) {
				var dist = Math.abs(x - currentX);
				var influence = Math.exp(-Math.pow(dist / 140, 2));
				var waveY = filamentY - (2.5 * Math.sin(x * 0.04 + t * 2.5) * influence);
				ctx.lineTo(x, waveY);
			}
			ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
			ctx.lineWidth = 1.0;
			ctx.stroke();

			requestAnimationFrame(renderPlasma);
		}

		requestAnimationFrame(renderPlasma);
	}


	/* ==========================================================================
	   Precision Moving Analog Station Clock (EST / EDT)
	   ========================================================================== */
	function initEstAnalogClock() {
		var hourHand = document.getElementById("clock-hand-hour");
		var minHand = document.getElementById("clock-hand-minute");
		var secHand = document.getElementById("clock-hand-second");
		var digitalEl = document.getElementById("clock-digital-time");
		if (!hourHand || !minHand || !secHand) return;

		var clockContainer = document.getElementById("home-est-clock");
		if (clockContainer) {
			clockContainer.setAttribute("role", "button");
			clockContainer.setAttribute("tabindex", "0");
			clockContainer.addEventListener("click", function () {
				window.location.href = "clock.html";
			});
			clockContainer.addEventListener("keydown", function (e) {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					window.location.href = "clock.html";
				}
			});
		}

		var timeFormatter = null;
		try {
			timeFormatter = new Intl.DateTimeFormat("en-US", {
				timeZone: "America/New_York",
				hour: "numeric",
				minute: "2-digit",
				second: "2-digit",
				hour12: true,
				timeZoneName: "short"
			});
		} catch (e) {}

		var lastDigitalSec = -1;

		function renderClock() {
			var now = new Date();
			// Compute time in Eastern Timezone (America/New_York handles daylight savings cleanly)
			var estStr = now.toLocaleString("en-US", { timeZone: "America/New_York" });
			var estDate = new Date(estStr);

			var h = estDate.getHours();
			var m = estDate.getMinutes();
			var s = estDate.getSeconds();
			var ms = now.getMilliseconds();

			// Continuous smooth mechanical sweep
			var secAngle = (s + ms / 1000) * 6; // 6 deg per sec
			var minAngle = (m + s / 60) * 6;
			var hourAngle = ((h % 12) + m / 60) * 30;

			hourHand.setAttribute("transform", "rotate(" + hourAngle.toFixed(2) + " 50 50)");
			minHand.setAttribute("transform", "rotate(" + minAngle.toFixed(2) + " 50 50)");
			secHand.setAttribute("transform", "rotate(" + secAngle.toFixed(2) + " 50 50)");

			if (digitalEl && s !== lastDigitalSec) {
				lastDigitalSec = s;
				if (timeFormatter) {
					digitalEl.textContent = timeFormatter.format(now);
				} else {
					var h12 = h % 12 || 12;
					var ampm = h >= 12 ? "PM" : "AM";
					var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
					digitalEl.textContent = h12 + ":" + pad(m) + ":" + pad(s) + " " + ampm + " EST";
				}
			}

			requestAnimationFrame(renderClock);
		}

		requestAnimationFrame(renderClock);
	}

	/* ==========================================================================
	   Global Internet Velocity & Continental Radar Console
	   ========================================================================== */
	function initGlobalInternetRadar() {
		var radarSection = document.getElementById("global-internet-radar");
		if (!radarSection) return;

		var RADAR_DEFAULT_VIEWBOX = [0, 15, 1000, 420];
		var RADAR_REGION_VIEWBOXES = {
			"North America": [30, 20, 490, 210],
			"Europe": [360, 25, 360, 165],
			"Asia-Pacific": [480, 75, 480, 240],
			"South America": [150, 170, 420, 230],
			"Africa": [380, 110, 360, 240],
			"Oceania": [680, 230, 300, 180]
		};

		var currentRadarVb = RADAR_DEFAULT_VIEWBOX.slice();
		var radarAnimId = null;
		var svgRadarMap = radarSection.querySelector(".radar-svg-map");
		var radarResetBtn = document.getElementById("radar-map-reset-btn");
		var radarOverlayResetBtn = document.getElementById("radar-map-overlay-reset");
		var isZoomed = false;

		function animateRadarViewBox(toVb, duration) {
			if (!svgRadarMap) return;
			duration = duration || 450;
			if (radarAnimId) cancelAnimationFrame(radarAnimId);
			var startVb = currentRadarVb.slice();
			var startTime = performance.now();

			function step(now) {
				var elapsed = now - startTime;
				var progress = Math.min(1, elapsed / duration);
				var ease = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;

				var cur = [
					startVb[0] + (toVb[0] - startVb[0]) * ease,
					startVb[1] + (toVb[1] - startVb[1]) * ease,
					startVb[2] + (toVb[2] - startVb[2]) * ease,
					startVb[3] + (toVb[3] - startVb[3]) * ease
				];
				currentRadarVb = cur;
				svgRadarMap.setAttribute("viewBox", cur[0].toFixed(2) + " " + cur[1].toFixed(2) + " " + cur[2].toFixed(2) + " " + cur[3].toFixed(2));

				if (progress < 1) {
					radarAnimId = requestAnimationFrame(step);
				} else {
					currentRadarVb = toVb.slice();
					svgRadarMap.setAttribute("viewBox", toVb.join(" "));
					radarAnimId = null;
				}
			}
			radarAnimId = requestAnimationFrame(step);
		}

		function resetRadarView() {
			isZoomed = false;
			animateRadarViewBox(RADAR_DEFAULT_VIEWBOX, 400);
			if (radarResetBtn) radarResetBtn.style.display = "none";
			if (radarOverlayResetBtn) radarOverlayResetBtn.style.display = "none";
            renderRegion("World");
		}

		if (radarResetBtn) radarResetBtn.addEventListener("click", resetRadarView);
		if (radarOverlayResetBtn) radarOverlayResetBtn.addEventListener("click", resetRadarView);

		var CONTINENTS_DATA = {
            "World": {flag: "🌐", subhead: "All continents combined", dl:0, ul:0, distKm:0, rtt:0},
			"North America": {
				flag: "🇺🇸 🇨🇦",
				subhead: "UTC-4 to UTC-8 • 580M Population",
				dl: 262.4,
				ul: 46.2,
				rtt: 16.2,
				ipv6: 54.2,
				status: "High Density Tier-1 Ingress",
				beaconHost: "https://1.1.1.1/cdn-cgi/trace",
				distKm: 1200,
				peak: "Evening Streaming Peak (19:00 - 23:00 EST)",
				color: "#0284c7"
			},
			"Europe": {
				flag: "🇪🇺 🇬🇧",
				subhead: "UTC+0 to UTC+3 • 745M Population",
				dl: 204.8,
				ul: 68.4,
				rtt: 22.4,
				ipv6: 49.8,
				status: "Symmetric FTTH & Dense IXP Fabric",
				beaconHost: "https://www.cloudflare.com/cdn-cgi/trace",
				distKm: 6500,
				peak: "Late Night Transition / Low Idle",
				color: "#10b981"
			},
			"Asia-Pacific": {
				flag: "🇯🇵 🇸🇬 🇦🇺",
				subhead: "UTC+7 to UTC+11 • 4.3B Population",
				dl: 178.6,
				ul: 54.1,
				rtt: 31.8,
				ipv6: 42.1,
				status: "Massive Subsea Terabit Interconnects",
				beaconHost: "https://cdnjs.cloudflare.com/robots.txt",
				distKm: 10500,
				peak: "Early Morning Regional Traffic Rising",
				color: "#f59e0b"
			},
			"South America": {
				flag: "🇧🇷 🇨🇱",
				subhead: "UTC-2 to UTC-5 • 440M Population",
				dl: 84.2,
				ul: 32.8,
				rtt: 48.5,
				ipv6: 38.6,
				status: "Rapid Coastal Fiber Expansion",
				beaconHost: "https://1.0.0.1/cdn-cgi/trace",
				distKm: 7800,
				peak: "Evening Peak Across Brasilia / Santiago",
				color: "#8b5cf6"
			},
			"Africa": {
				flag: "🇿🇦 🇳🇬",
				subhead: "UTC-1 to UTC+4 • 1.5B Population",
				dl: 46.5,
				ul: 18.2,
				rtt: 64.2,
				ipv6: 19.4,
				status: "2Africa & Equiano Subsea Trunking Online",
				beaconHost: "https://1.1.1.1/cdn-cgi/trace",
				distKm: 11000,
				peak: "Deep Night Low / Data Center Maintenance",
				color: "#ec4899"
			},
			"Oceania": {
				flag: "🇦🇺 🇳🇿",
				subhead: "UTC+10 to UTC+12 • 45M Population",
				dl: 142.1,
				ul: 28.5,
				rtt: 38.2,
				ipv6: 36.2,
				status: "Trans-Pacific Subsea Links",
				beaconHost: "https://1.0.0.1/cdn-cgi/trace",
				distKm: 14800,
				peak: "Midday Business & High Enterprise Load",
				color: "#14b8a6"
			}
		};

		var activeRegion = "World";
        var hoveredRegion = null, hoverEnter = null, hoverLeave = null;
		var liveGeoData = null;
		var liveRadarData = null;
		var RADAR_CONTINENT_CODES = { "World": "world", "North America": "NA", "Europe": "EU", "Asia-Pacific": "AS", "South America": "SA", "Africa": "AF", "Oceania": "OC" };

		var flagEl = document.getElementById("inspector-flag");
		var titleEl = document.getElementById("inspector-title");
		var subheadEl = document.getElementById("inspector-subhead");
		var dlValEl = document.getElementById("meter-dl-val");
		var dlFillEl = document.getElementById("meter-dl-fill");
		var ulValEl = document.getElementById("meter-ul-val");
		var ulFillEl = document.getElementById("meter-ul-fill");
		var rttValEl = document.getElementById("pill-rtt-val");
		var ipv6ValEl = document.getElementById("pill-ipv6-val");
		var visitsValEl = document.getElementById("pill-visits-val");
		var peakValEl = document.getElementById("pill-peak-val");
		var sessionsEl = document.getElementById("radar-global-sessions");
		var probeBtn = document.getElementById("radar-probe-btn");
		var probeResultEl = document.getElementById("radar-probe-result");

		function renderRegion(reg, optZoom, preview) {
            if (!preview) { clearTimeout(hoverEnter); clearTimeout(hoverLeave); hoveredRegion = null; activeRegion = reg; }
			if (optZoom && reg !== "World") {
				var targetVb = RADAR_REGION_VIEWBOXES[reg] || RADAR_DEFAULT_VIEWBOX;
				isZoomed = true;
				animateRadarViewBox(targetVb, 450);
				if (radarResetBtn) radarResetBtn.style.display = "inline-flex";
				if (radarOverlayResetBtn) radarOverlayResetBtn.style.display = "inline-flex";
			}
			var data = CONTINENTS_DATA[reg] || CONTINENTS_DATA["World"];

			var radarCode = RADAR_CONTINENT_CODES[reg] || "world";
			var radarStats = (liveRadarData && liveRadarData.regions) ? liveRadarData.regions[radarCode] : null;

			if (flagEl) flagEl.textContent = data.flag;
			if (titleEl) titleEl.textContent = reg;
			if (subheadEl) subheadEl.textContent = radarStats ? (data.subhead ? data.subhead + " · " : "") + "Cloudflare Radar medians · trailing 90 days" : "Geographic reference · network statistics not measured";

			if (dlValEl) dlValEl.textContent = radarStats ? radarStats.dl.toFixed(1) + " Mbps" : "Not measured";
			if (dlFillEl) dlFillEl.style.width = radarStats ? Math.min(100, (radarStats.dl / 400) * 100) + "%" : "0%";

			if (ulValEl) ulValEl.textContent = radarStats ? radarStats.ul.toFixed(1) + " Mbps" : "Not measured";
			if (ulFillEl) ulFillEl.style.width = radarStats ? Math.min(100, (radarStats.ul / 200) * 100) + "%" : "0%";

			if (rttValEl) rttValEl.textContent = radarStats ? radarStats.rtt.toFixed(1) + " ms" : "Not measured";
			if (ipv6ValEl) ipv6ValEl.textContent = radarStats ? radarStats.ipv6.toFixed(1) + "%" : "Not measured";

			// Check portfolio visits for this region
            var visitsCount = null;
            if (liveGeoData && liveGeoData.regions) {
                if (reg === "World") visitsCount = liveGeoData.total;
                else if (Object.prototype.hasOwnProperty.call(liveGeoData.regions, reg)) visitsCount = liveGeoData.regions[reg];
            }
            if (visitsValEl) visitsValEl.textContent = (liveGeoData && typeof liveGeoData.total === "number") ? liveGeoData.total.toLocaleString() + " activity events" : "Not separately available";
            if (peakValEl) peakValEl.textContent = visitsCount === null ? "Not separately available" : visitsCount.toLocaleString() + " activity events";

			// Update tabs
			var tabs = radarSection.querySelectorAll(".radar-tab-btn");
			tabs.forEach(function (tab) {
				var t = tab.getAttribute("data-tab");
				if (t === reg) {
					tab.classList.add("active");
					tab.setAttribute("aria-selected", "true");
				} else {
					tab.classList.remove("active");
					tab.setAttribute("aria-selected", "false");
				}
			});

			// Update map land highlights
			var lands = radarSection.querySelectorAll(".radar-land");
			lands.forEach(function (land) {
				var lr = land.getAttribute("data-region");
				if (lr === reg) {
					land.classList.add("radar-land-active");
				} else {
					land.classList.remove("radar-land-active");
				}
			});

			// Reset probe result hint
			if (probeResultEl) {
				probeResultEl.textContent = 'Time a browser request to an anycast endpoint. This does not measure a route to the selected region.';
			}
		}

		// Wire up Tab Clicks (with smooth zoom)
		var tabs = radarSection.querySelectorAll(".radar-tab-btn");
		tabs.forEach(function (tab) {
			tab.addEventListener("click", function () {
				var targetReg = tab.getAttribute("data-tab");
				if (targetReg === "World") resetRadarView(); else if (targetReg) renderRegion(targetReg, true);
			});
		});

		// Wire up Map Land Clicks (with smooth zoom)
		var lands = radarSection.querySelectorAll(".radar-land");
		lands.forEach(function (land) {
			land.addEventListener("click", function () {
				var targetReg = land.getAttribute("data-region");
				if (targetReg === "World") resetRadarView(); else if (targetReg) renderRegion(targetReg, true);
			});
		});

        function attachRegionPreview(element) {
            element.addEventListener('mouseenter', function () {
                clearTimeout(hoverEnter); clearTimeout(hoverLeave);
                var reg = element.getAttribute('data-region');
                hoverEnter = setTimeout(function () { hoveredRegion = reg; renderRegion(reg, false, true); }, 180);
            });
            element.addEventListener('mouseleave', function () {
                clearTimeout(hoverEnter); clearTimeout(hoverLeave);
                hoverLeave = setTimeout(function () { hoveredRegion = null; renderRegion(activeRegion, false, true); }, 220);
            });
        }
        lands.forEach(attachRegionPreview);
		// Wire up IXP Node Clicks (with smooth zoom)
		var ixpNodes = radarSection.querySelectorAll(".ixp-node");
		ixpNodes.forEach(function (node) {
			node.addEventListener("click", function () {
				var targetReg = node.getAttribute("data-region");
				if (targetReg === "World") resetRadarView(); else if (targetReg) renderRegion(targetReg, true);
			});
		});

        // Time one request to an anycast endpoint; do not infer location or fiber speed.
        if (probeBtn) probeBtn.addEventListener('click', async function(){
            probeBtn.disabled=true;probeBtn.textContent='Timing request…';
            var started=performance.now();
            try {
                await fetch('https://1.1.1.1/cdn-cgi/trace',{cache:'no-store',mode:'no-cors',signal:AbortSignal.timeout(4000)});
                if(probeResultEl)probeResultEl.textContent=(performance.now()-started).toFixed(1)+' ms browser request duration to an anycast endpoint. An opaque response does not expose HTTP status. This does not locate the server in the selected continent or measure signal velocity.';
            } catch(e){if(probeResultEl)probeResultEl.textContent='Request failed or timed out. No successful timing is reported.';}
            finally {probeBtn.disabled=false;probeBtn.textContent='Time Edge Request';}
        });

		// Fetch Cloudflare Radar continent medians via the same-origin relay
		async function syncRadarStats() {
			try {
				var res = await fetch("/api/radar-stats", { cache: "no-store" });
				if (!res.ok) return;
				var json = await res.json();
				if (!json || !json.regions) return;
				liveRadarData = json;
				renderRegion(hoveredRegion || activeRegion, false, Boolean(hoveredRegion));
			} catch (e) {}
		}

		// Dynamically Sync Live Visitor Footprint from NUC Gateway
		async function syncLiveVisitorStats() {
			try {
				var res = await fetch("https://nucwol3-ssd.taile72a68.ts.net/website-chat/traffic-geo", { cache: "no-store" });
				if (!res.ok) return;
				var json = await res.json();
				if (!json || typeof json.total !== "number") return;
				liveGeoData = json;
				if (sessionsEl) {
					sessionsEl.textContent = json.total.toLocaleString() + " Regional Activity Events";
				}
				renderRegion(hoveredRegion || activeRegion, false, Boolean(hoveredRegion));
			} catch (e) {}
		}

		renderRegion("World");
		syncLiveVisitorStats();
		syncRadarStats();
		window.setInterval(syncLiveVisitorStats, 45000);
	}


	/* ==========================================================================
	   Dedicated Desk Clock & Screen Wake Lock Controller (clock.html)
	   ========================================================================== */
	function initDedicatedDeskClock() {
		var deskCard = document.getElementById("desk-clock-card");
		if (!deskCard) return;

		var hourHand = document.getElementById("big-hand-hour");
		var minHand = document.getElementById("big-hand-minute");
		var secHand = document.getElementById("big-hand-second");
		var dateEl = document.getElementById("desk-clock-date");
		var timeValEl = document.getElementById("desk-clock-time");
		var ampmEl = document.getElementById("desk-clock-ampm");
		var zoneEl = document.getElementById("desk-clock-zone");
		var offsetEl = document.getElementById("desk-clock-offset");
		var dialTzEl = document.getElementById("big-dial-tz");

		var wakeBtn = document.getElementById("wake-lock-toggle");
		var wakeIcon = document.getElementById("wake-icon");
		var wakeLabel = document.getElementById("wake-label");
		var wakeHint = document.getElementById("wake-status-hint");

		var dimmerBtn = document.getElementById("dimmer-toggle");
		var tzBtn = document.getElementById("tz-toggle");
		var tzLabel = document.getElementById("tz-label");
		var fsBtn = document.getElementById("fullscreen-toggle");

		// Timezone modes: "est", "local", "utc"
		var tzModes = ["est", "local", "utc"];
		var tzIndex = 0;

		// 1. Screen Wake Lock Implementation
		var wakeLockObj = null;

		async function acquireWakeLock() {
			if ("wakeLock" in navigator) {
				try {
					wakeLockObj = await navigator.wakeLock.request("screen");
					wakeLockObj.addEventListener("release", function () {
						wakeLockObj = null;
						updateWakeUI(false);
					});
					updateWakeUI(true);
				} catch (err) {
					console.warn("Wake lock request failed:", err);
					updateWakeUI(false, "Device battery saver blocked wake lock");
				}
			} else {
				updateWakeUI(false, "Wake Lock API not supported on this browser");
			}
		}

		async function releaseWakeLock() {
			if (wakeLockObj) {
				try {
					await wakeLockObj.release();
				} catch (e) {}
				wakeLockObj = null;
				updateWakeUI(false);
			}
		}

		function updateWakeUI(active, errMsg) {
			if (active) {
				if (wakeBtn) {
					wakeBtn.classList.add("wake-active");
					wakeBtn.setAttribute("aria-pressed", "true");
				}
				if (wakeIcon) wakeIcon.textContent = "🔆";
				if (wakeLabel) wakeLabel.textContent = "Always Keep Screen Awake: ON";
				if (wakeHint) wakeHint.innerHTML = '<span style="color:#059669;font-weight:700;">🔆 Screen Wake Lock is ACTIVE.</span> The browser currently holds a screen wake lock. The system may release it when page visibility, power, or policy changes.';
			} else {
				if (wakeBtn) {
					wakeBtn.classList.remove("wake-active");
					wakeBtn.setAttribute("aria-pressed", "false");
				}
				if (wakeIcon) wakeIcon.textContent = "💤";
				if (wakeLabel) wakeLabel.textContent = "Always Keep Screen Awake: OFF";
				if (wakeHint) {
					wakeHint.textContent = errMsg || "Display will follow device's normal screen timeout. Tap to keep screen illuminated indefinitely.";
				}
			}
		}

		if (wakeBtn) {
			wakeBtn.addEventListener("click", function () {
				if (wakeLockObj) {
					releaseWakeLock();
				} else {
					acquireWakeLock();
				}
			});
		}

		// Re-acquire lock if user switches away and returns
		document.addEventListener("visibilitychange", function () {
			if (wakeLockObj !== null && document.visibilityState === "visible") {
				acquireWakeLock();
			}
		});

		// 2. Nightstand Dimmer Mode
		if (dimmerBtn) {
			dimmerBtn.addEventListener("click", function () {
				deskCard.classList.toggle("dimmer-active");
				var isActive = deskCard.classList.contains("dimmer-active");
				dimmerBtn.setAttribute("aria-pressed", String(isActive));
			});
		}

		// 3. Timezone Cycle
		if (tzBtn) {
			tzBtn.addEventListener("click", function () {
				tzIndex = (tzIndex + 1) % tzModes.length;
				var curMode = tzModes[tzIndex];
				if (curMode === "est") {
					tzLabel.textContent = easternZoneInfo(new Date()).abbr + " (Homelab)";
					if (dialTzEl) dialTzEl.textContent = "EASTERN TIME • MICHIGAN";
				} else if (curMode === "local") {
					tzLabel.textContent = "Local Device Time";
					if (dialTzEl) dialTzEl.textContent = "LOCAL DEVICE TIME";
				} else {
					tzLabel.textContent = "UTC (Universal)";
					if (dialTzEl) dialTzEl.textContent = "COORDINATED UNIVERSAL TIME";
				}
			});
		}

		// 4. Fullscreen
		if (fsBtn) {
			fsBtn.addEventListener("click", function () {
				if (!document.fullscreenElement) {
					document.documentElement.requestFullscreen().catch(function () {});
				} else {
					document.exitFullscreen().catch(function () {});
				}
			});
		}

		// Eastern abbreviation + UTC offset for a given instant, DST-aware.
		function easternZoneInfo(instant) {
			try {
				var parts = new Intl.DateTimeFormat("en-US", {
					timeZone: "America/New_York", timeZoneName: "short"
				}).formatToParts(instant);
				var abbr = "ET";
				parts.forEach(function (p) { if (p.type === "timeZoneName") abbr = p.value; });
				var isDst = abbr === "EDT";
				return {
					abbr: abbr,
					offsetLabel: isDst ? "UTC-04:00 (Eastern Daylight Time)" : "UTC-05:00 (Eastern Standard Time)"
				};
			} catch (e) {
				return { abbr: "ET", offsetLabel: "Eastern Time (Michigan)" };
			}
		}

		// 5. Continuous Clock Render Loop
		function renderDeskClock() {
			var now = new Date();
			var curMode = tzModes[tzIndex];
			var targetTz = curMode === "est" ? "America/New_York" : (curMode === "utc" ? "UTC" : undefined);

			var dateObj;
			if (targetTz) {
				var str = now.toLocaleString("en-US", { timeZone: targetTz });
				dateObj = new Date(str);
			} else {
				dateObj = now;
			}

			var h = dateObj.getHours();
			var m = dateObj.getMinutes();
			var s = dateObj.getSeconds();
			var ms = now.getMilliseconds();

			// 60fps mechanical sweep
			var secAngle = (s + ms / 1000) * 6;
			var minAngle = (m + s / 60) * 6;
			var hourAngle = ((h % 12) + m / 60) * 30;

			if (hourHand) hourHand.setAttribute("transform", "rotate(" + hourAngle.toFixed(2) + " 100 100)");
			if (minHand) minHand.setAttribute("transform", "rotate(" + minAngle.toFixed(2) + " 100 100)");
			if (secHand) secHand.setAttribute("transform", "rotate(" + secAngle.toFixed(2) + " 100 100)");

			// Digital Readouts
			if (timeValEl) {
				var h12 = h % 12 || 12;
				var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
				timeValEl.textContent = pad(h12) + ":" + pad(m) + ":" + pad(s);
				if (ampmEl) ampmEl.textContent = h >= 12 ? "PM" : "AM";
				if (zoneEl) {
					// Derive EST vs EDT from the actual Eastern offset for
					// today (Dec 27, 2026 audit: this was hardcoded "EDT",
					// so December wrongly showed daylight time).
					var eastern = easternZoneInfo(now);
					zoneEl.textContent = curMode === "est" ? eastern.abbr : (curMode === "utc" ? "UTC" : "LOCAL");
					if (offsetEl) {
						offsetEl.textContent = curMode === "est" ? eastern.offsetLabel :
							(curMode === "utc" ? "UTC+00:00 (Coordinated Universal Time)" : "Device local time");
					}
				}
			}

			if (dateEl) {
				var days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
				var months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
				dateEl.textContent = days[dateObj.getDay()] + ", " + months[dateObj.getMonth()] + " " + dateObj.getDate() + ", " + dateObj.getFullYear();
			}

			requestAnimationFrame(renderDeskClock);
		}

		requestAnimationFrame(renderDeskClock);
	}

		function initAllEasterEggs() {
		var buffer = "";

		window.addEventListener("keydown", function (e) {
			// Suppress easter eggs when user is typing in form inputs, textareas, contenteditable elements, or chat
			var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
			if (tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable) ||
				(e.target && e.target.closest && e.target.closest(".portfolio-chat, .portfolio-phone, .portfolio-chat-panel, .portfolio-phone-panel, form, input, textarea"))) {
				return;
			}
			if (e.key && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
				buffer = (buffer + e.key.toLowerCase()).slice(-16);
				if (buffer.endsWith("andrew")) {
					buffer = "";
					triggerFaviconExplosion();
				} else if (buffer.endsWith("apple")) {
					buffer = "";
					triggerAppleRain();
				} else if (buffer.endsWith("windows")) {
					buffer = "";
					triggerWindowsZoom();
				} else if (buffer.endsWith("android")) {
					buffer = "";
					triggerAndroidSurprise();
				} else if (buffer.endsWith("iphone")) {
					buffer = "";
					triggerIphoneEntrance();
				} else if (buffer.endsWith("500t")) {
					buffer = "";
					triggerAntigravity500TMilestone();
				} else if (buffer.endsWith("mac")) {
					buffer = "";
					triggerMac1984();
				} else if (buffer.endsWith("christmas") || buffer.endsWith("xmas")) {
					buffer = "";
					setSeasonalTheme("christmas");
				} else if (buffer.endsWith("thanksgiving") || buffer.endsWith("autumn") || buffer.endsWith("harvest")) {
					buffer = "";
					setSeasonalTheme("thanksgiving");
				} else if (buffer.endsWith("valentines") || buffer.endsWith("valentine") || buffer.endsWith("hearts")) {
					buffer = "";
					setSeasonalTheme("valentines");
				} else if (buffer.endsWith("winter")) {
					buffer = "";
					setSeasonalTheme("winter");
				} else if (buffer.endsWith("halloween") || buffer.endsWith("spooky")) {
					buffer = "";
					setSeasonalTheme("halloween");
				} else if (buffer.endsWith("stpatricks") || buffer.endsWith("shamrock")) {
					buffer = "";
					setSeasonalTheme("stpatricks");
				} else if (buffer.endsWith("patriotic") || buffer.endsWith("july4")) {
					buffer = "";
					setSeasonalTheme("patriotic");
				}
			}
		});

		// 1. Andrew Favicon Radial Blast
		function triggerFaviconExplosion() {
			var numParticles = 46;
			var centerX = window.innerWidth / 2;
			var centerY = window.innerHeight / 2;

			// Blast tiles use the SVG icon link, whose href syncThemedFavicon()
			// keeps pointed at the active palette's logo variant, so the
			// explosion rains the themed logo rather than the unthemed one.
			var svgIconLink = document.querySelector("link[rel='icon'][type='image/svg+xml']");
			var iconLink = document.querySelector("link[rel*='icon']");
			var iconSrc = (svgIconLink && svgIconLink.getAttribute("href")) || (iconLink && iconLink.getAttribute("href")) || "favicon.ico";

			var container = document.createElement("div");
			container.className = "andrew-favicon-blast";
			container.style.position = "fixed";
			container.style.left = "0";
			container.style.top = "0";
			container.style.width = "100vw";
			container.style.height = "100vh";
			container.style.pointerEvents = "none";
			container.style.zIndex = "999999";
			container.style.overflow = "hidden";
			document.body.appendChild(container);

			var particles = [];

			for (var i = 0; i < numParticles; i++) {
				var img = document.createElement("img");
				img.src = iconSrc;
				img.alt = "";
				var size = 26 + Math.random() * 26;
				img.style.position = "absolute";
				img.style.width = size + "px";
				img.style.height = size + "px";
				img.style.left = (centerX - size / 2) + "px";
				img.style.top = (centerY - size / 2) + "px";
				img.style.willChange = "transform, opacity";
				img.style.filter = "drop-shadow(0 4px 10px rgba(0, 45, 90, 0.4))";
				container.appendChild(img);

				var angle = Math.random() * Math.PI * 2;
				var speed = 7 + Math.random() * 14;
				var vx = Math.cos(angle) * speed;
				var vy = Math.sin(angle) * speed - (4 + Math.random() * 4);
				var spin = (Math.random() - 0.5) * 22;

				particles.push({
					el: img,
					x: centerX - size / 2,
					y: centerY - size / 2,
					vx: vx,
					vy: vy,
					rotation: Math.random() * 360,
					spin: spin,
					opacity: 1,
					scale: 1,
					decay: 0.011 + Math.random() * 0.008
				});
			}

			var gravity = 0.42;

			function animate() {
				var alive = false;
				for (var j = 0; j < particles.length; j++) {
					var p = particles[j];
					p.x += p.vx;
					p.y += p.vy;
					p.vy += gravity;
					p.vx *= 0.985;
					p.rotation += p.spin;
					p.opacity -= p.decay;
					p.scale = Math.max(0.2, p.scale - 0.004);

					if (p.opacity > 0) {
						alive = true;
						p.el.style.transform = "translate3d(" + (p.x - centerX) + "px, " + (p.y - centerY) + "px, 0) rotate(" + p.rotation + "deg) scale(" + p.scale + ")";
						p.el.style.opacity = p.opacity;
					} else {
						p.el.style.opacity = "0";
					}
				}

				if (alive) {
					requestAnimationFrame(animate);
				} else {
					if (container.parentNode) container.parentNode.removeChild(container);
				}
			}

			requestAnimationFrame(animate);
		}

		// 2. Apple Emojis & 1984 Rain
		function triggerAppleRain() {
			var container = document.createElement("div");
			container.className = "apple-rain-overlay";
			container.style.position = "fixed";
			container.style.left = "0";
			container.style.top = "0";
			container.style.width = "100vw";
			container.style.height = "100vh";
			container.style.pointerEvents = "none";
			container.style.zIndex = "999999";
			container.style.overflow = "hidden";
			document.body.appendChild(container);

			var symbols = ["🍎", "🍏", "1984", "🍎", "🍏", "1984", "🍎"];
			var drops = [];
			var numDrops = 52;

			for (var i = 0; i < numDrops; i++) {
				var drop = document.createElement("div");
				var item = symbols[Math.floor(Math.random() * symbols.length)];
				drop.textContent = item;
				drop.style.position = "absolute";
				drop.style.left = (Math.random() * 95) + "vw";
				drop.style.top = (-40 - Math.random() * 60) + "px";
				drop.style.userSelect = "none";
				drop.style.willChange = "transform, opacity";

				if (item === "1984") {
					drop.style.fontFamily = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
					drop.style.fontWeight = "900";
					drop.style.fontSize = (16 + Math.random() * 18) + "px";
					drop.style.color = "#facc15";
					drop.style.textShadow = "0 0 8px rgba(250, 204, 21, 0.6)";
					drop.style.letterSpacing = "0.08em";
				} else {
					drop.style.fontSize = (24 + Math.random() * 26) + "px";
					drop.style.filter = "drop-shadow(0 4px 10px rgba(0,0,0,0.3))";
				}

				container.appendChild(drop);

				drops.push({
					el: drop,
					y: -40 - Math.random() * 80,
					speed: 3 + Math.random() * 6.5,
					drift: (Math.random() - 0.5) * 1.5,
					xDrift: 0,
					rot: (Math.random() - 0.5) * 20,
					rotSpeed: (Math.random() - 0.5) * 3,
					opacity: 1
				});
			}

			var startTime = performance.now();
			function fall(now) {
				var elapsed = (now - startTime) / 1000;
				var alive = false;
				for (var j = 0; j < drops.length; j++) {
					var d = drops[j];
					d.y += d.speed;
					d.xDrift += d.drift;
					d.rot += d.rotSpeed;

					if (d.y < window.innerHeight + 60 && elapsed < 5.5) {
						alive = true;
						var fade = elapsed > 4.2 ? Math.max(0, 1 - (elapsed - 4.2) / 1.3) : 1;
						d.el.style.transform = "translate3d(" + d.xDrift + "px, " + d.y + "px, 0) rotate(" + d.rot + "deg)";
						d.el.style.opacity = fade;
					} else {
						d.el.style.opacity = "0";
					}
				}

				if (alive) {
					requestAnimationFrame(fall);
				} else {
					if (container.parentNode) container.parentNode.removeChild(container);
				}
			}
			requestAnimationFrame(fall);
		}

		// 3. Windows 10 Logo Expanding & Fading
		function triggerWindowsZoom() {
			var overlay = document.createElement("div");
			overlay.className = "windows-zoom-overlay";
			overlay.style.position = "fixed";
			overlay.style.inset = "0";
			overlay.style.zIndex = "999999";
			overlay.style.pointerEvents = "none";
			overlay.style.display = "flex";
			overlay.style.alignItems = "center";
			overlay.style.justifyContent = "center";
			overlay.style.background = "rgba(0, 0, 0, 0.4)";
			overlay.style.backdropFilter = "blur(2px)";
			overlay.style.overflow = "hidden";
			overlay.style.transition = "opacity 0.4s ease-out";

			var svgWrapper = document.createElement("div");
			svgWrapper.style.transformOrigin = "center center";
			svgWrapper.style.willChange = "transform, opacity";

			svgWrapper.innerHTML = [
				'<svg viewBox="0 0 88 88" width="130" height="130" style="filter: drop-shadow(0 0 35px rgba(0, 164, 239, 0.95));">',
				'  <polygon points="0,12 36,7 36,42 0,42" fill="#00a4ef"/>',
				'  <polygon points="40,6 88,0 88,42 40,42" fill="#00a4ef"/>',
				'  <polygon points="0,46 36,46 36,81 0,76" fill="#00a4ef"/>',
				'  <polygon points="40,46 88,46 88,88 40,82" fill="#00a4ef"/>',
				'</svg>'
			].join("");

			overlay.appendChild(svgWrapper);
			document.body.appendChild(overlay);

			var startTime = performance.now();
			var duration = 3200; // ms

			function zoom(now) {
				var progress = (now - startTime) / duration;
				if (progress >= 1) {
					if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
					return;
				}

				// Exponential smooth scale from 0.1 to 32
				var scale = 0.1 + Math.pow(progress, 2.6) * 36;
				var opacity = 1;
				if (progress < 0.12) {
					opacity = progress / 0.12;
				} else if (progress > 0.72) {
					opacity = Math.max(0, 1 - (progress - 0.72) / 0.28);
				}

				svgWrapper.style.transform = "scale(" + scale.toFixed(3) + ")";
				svgWrapper.style.opacity = opacity.toFixed(3);
				overlay.style.background = "rgba(0, 0, 0, " + (0.45 * opacity).toFixed(3) + ")";

				requestAnimationFrame(zoom);
			}

			requestAnimationFrame(zoom);
		}

		// 4. Android Bugdroid Backflip & Sweet Desserts Celebration
		function triggerAndroidSurprise() {
			var container = document.createElement("div");
			container.className = "android-surprise-overlay";
			container.style.position = "fixed";
			container.style.inset = "0";
			container.style.zIndex = "999999";
			container.style.pointerEvents = "none";
			container.style.overflow = "hidden";

			// Bugdroid Character Element
			var droid = document.createElement("div");
			droid.style.position = "absolute";
			droid.style.bottom = "-160px";
			droid.style.left = "calc(50% - 60px)";
			droid.style.width = "120px";
			droid.style.height = "130px";
			droid.style.willChange = "transform, opacity";
			droid.style.textAlign = "center";

			// Clean Android Bugdroid SVG
			droid.innerHTML = [
				'<div class="android-speech-bubble" style="background:#0f172a; border:2px solid #3ddc84; border-radius:12px; padding:6px 12px; color:#3ddc84; font-family:sans-serif; font-weight:800; font-size:0.85rem; box-shadow:0 4px 14px rgba(61,220,132,0.4); margin-bottom:8px; white-space:nowrap; display:inline-block;">',
				'  Hello Android! 🤖 👋',
				'</div>',
				'<svg viewBox="0 0 100 105" width="100" height="105" style="filter: drop-shadow(0 6px 16px rgba(0,0,0,0.45));">',
				'  <!-- Antennae -->',
				'  <line x1="36" y1="20" x2="26" y2="6" stroke="#3ddc84" stroke-width="4.5" stroke-linecap="round"/>',
				'  <line x1="64" y1="20" x2="74" y2="6" stroke="#3ddc84" stroke-width="4.5" stroke-linecap="round"/>',
				'  <!-- Head -->',
				'  <path d="M 22 36 A 28 28 0 0 1 78 36 Z" fill="#3ddc84"/>',
				'  <!-- Eyes -->',
				'  <circle cx="38" cy="26" r="3.2" fill="#ffffff"/>',
				'  <circle cx="62" cy="26" r="3.2" fill="#ffffff"/>',
				'  <!-- Torso Body -->',
				'  <rect x="22" y="41" width="56" height="46" rx="6" fill="#3ddc84"/>',
				'  <!-- Left Arm -->',
				'  <rect x="8" y="43" width="9" height="34" rx="4.5" fill="#3ddc84"/>',
				'  <!-- Right Waving Arm -->',
				'  <rect x="83" y="32" width="9" height="34" rx="4.5" fill="#3ddc84" transform="rotate(-25 87 32)"/>',
				'  <!-- Legs -->',
				'  <rect x="33" y="90" width="9" height="15" rx="4.5" fill="#3ddc84"/>',
				'  <rect x="58" y="90" width="9" height="15" rx="4.5" fill="#3ddc84"/>',
				'</svg>'
			].join("");

			container.appendChild(droid);
			document.body.appendChild(container);

			var desserts = ["🧁", "🍩", "🍬", "🍦", "🍭", "🍫", "🍪", "🍡", "🧁", "🍩", "🍬"];
			var candies = [];

			function spawnDessertShower() {
				for (var k = 0; k < 28; k++) {
					var el = document.createElement("div");
					el.textContent = desserts[k % desserts.length];
					el.style.position = "absolute";
					el.style.left = (window.innerWidth / 2) + "px";
					el.style.bottom = "120px";
					el.style.fontSize = (22 + Math.random() * 18) + "px";
					el.style.userSelect = "none";
					el.style.willChange = "transform, opacity";
					container.appendChild(el);

					var angle = (Math.PI * 0.15) + (Math.random() * Math.PI * 0.7); // upward arc
					var speed = 7 + Math.random() * 11;
					candies.push({
						el: el,
						x: window.innerWidth / 2,
						y: window.innerHeight - 120,
						vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
						vy: -Math.sin(angle) * speed,
						rot: Math.random() * 360,
						spin: (Math.random() - 0.5) * 16,
						opacity: 1
					});
				}
			}

			var startTime = performance.now();
			var popped = false;

			function animateDroid(now) {
				var t = (now - startTime) / 1000;

				// Phase 1: Pop up (0.0s - 0.8s)
				if (t < 0.8) {
					var p = t / 0.8;
					var ease = 1 - Math.pow(1 - p, 3);
					var y = -160 + ease * 200; // ends at bottom: 40px
					droid.style.transform = "translateY(" + (-y) + "px)";
				}
				// Phase 2: Energetic backflip and dessert burst (0.8s - 1.8s)
				else if (t < 1.8) {
					if (!popped) {
						popped = true;
						spawnDessertShower();
					}
					var flipP = (t - 0.8) / 1.0;
					var jumpY = Math.sin(flipP * Math.PI) * 90;
					var flipAngle = -flipP * 360;
					droid.style.transform = "translateY(" + (-200 - jumpY) + "px) rotate(" + flipAngle + "deg)";
				}
				// Phase 3: Happy pause and wave (1.8s - 2.8s)
				else if (t < 2.8) {
					droid.style.transform = "translateY(-200px) scale(" + (1 + Math.sin((t - 1.8) * 10) * 0.05) + ")";
				}
				// Phase 4: Slide back down (2.8s - 3.6s)
				else if (t < 3.6) {
					var exitP = (t - 2.8) / 0.8;
					var easeOut = Math.pow(exitP, 2);
					var yExit = 200 - easeOut * 240;
					droid.style.transform = "translateY(" + (-yExit) + "px)";
					droid.style.opacity = Math.max(0, 1 - exitP);
				}

				// Animate dessert candies
				for (var c = 0; c < candies.length; c++) {
					var item = candies[c];
					item.x += item.vx;
					item.y += item.vy;
					item.vy += 0.42; // gravity
					item.rot += item.spin;
					item.opacity -= 0.012;
					if (item.opacity > 0) {
						item.el.style.transform = "translate3d(" + (item.x - window.innerWidth / 2) + "px, " + (item.y - (window.innerHeight - 120)) + "px, 0) rotate(" + item.rot + "deg)";
						item.el.style.opacity = item.opacity;
					} else {
						item.el.style.opacity = "0";
					}
				}

				if (t < 3.8) {
					requestAnimationFrame(animateDroid);
				} else {
					if (container.parentNode) container.parentNode.removeChild(container);
				}
			}

			requestAnimationFrame(animateDroid);
		}

		// 5. iPhone 2007 Steve Jobs Keynote Entrance
		function triggerIphoneEntrance() {
			var overlay = document.createElement("div");
			overlay.className = "iphone-entrance-overlay";
			overlay.style.position = "fixed";
			overlay.style.inset = "0";
			overlay.style.zIndex = "999999";
			overlay.style.pointerEvents = "none";
			overlay.style.display = "flex";
			overlay.style.alignItems = "center";
			overlay.style.justifyContent = "center";
			overlay.style.background = "radial-gradient(circle at 50% 45%, rgba(15, 23, 42, 0.85) 0%, rgba(2, 6, 23, 0.94) 85%)";
			overlay.style.backdropFilter = "blur(4px)";
			overlay.style.overflow = "hidden";
			overlay.style.transition = "opacity 0.5s ease-out";

			var card = document.createElement("div");
			card.style.background = "rgba(15, 23, 42, 0.92)";
			card.style.border = "1px solid rgba(56, 189, 248, 0.4)";
			card.style.borderRadius = "20px";
			card.style.padding = "32px 36px";
			card.style.boxShadow = "0 25px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.25)";
			card.style.textAlign = "center";
			card.style.maxWidth = "480px";
			card.style.width = "calc(100vw - 40px)";
			card.style.color = "#f8fafc";
			card.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif";
			card.style.willChange = "transform, opacity";

			card.innerHTML = [
				'<div style="font-size:0.75rem; font-weight:800; letter-spacing:0.12em; color:#facc15; text-transform:uppercase; margin-bottom:8px;">',
				'  January 9, 2007 &bull; Moscone Center, San Francisco',
				'</div>',
				'<div style="font-size:3.8rem; font-weight:900; line-height:1; letter-spacing:-0.03em; background:linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:14px;">',
				'  2007',
				'</div>',
				'<div style="margin: 12px auto; display:flex; justify-content:center;">',
				'  <!-- Classic Original 2007 iPhone Silhouette -->',
				'  <svg viewBox="0 0 64 120" width="64" height="120" style="filter: drop-shadow(0 6px 18px rgba(56, 189, 248, 0.35));">',
				'    <!-- Aluminum & Glass Bezel -->',
				'    <rect x="2" y="2" width="60" height="116" rx="12" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>',
				'    <!-- Screen Glass -->',
				'    <rect x="7" y="18" width="50" height="78" rx="3" fill="#0284c7" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.2"/>',
				'    <!-- Speaker Earpiece -->',
				'    <line x1="26" y1="10" x2="38" y2="10" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>',
				'    <!-- Classic Circular Home Button -->',
				'    <circle cx="32" cy="105" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.5"/>',
				'    <rect x="29.5" y="102.5" width="5" height="5" rx="1" fill="none" stroke="#94a3b8" stroke-width="0.9"/>',
				'  </svg>',
				'</div>',
				'<p style="font-size:1.05rem; font-weight:600; color:#f8fafc; margin:14px 0 6px; line-height:1.4;">',
				'  &ldquo;Every once in a while, a revolutionary product comes along that changes everything.&rdquo;',
				'</p>',
				'<div style="font-size:0.85rem; font-weight:700; color:#38bdf8; text-transform:uppercase; letter-spacing:0.08em; margin-top:8px;">',
				'  Apple Reinvents The Phone.',
				'</div>'
			].join("");

			overlay.appendChild(card);
			document.body.appendChild(overlay);

			var startTime = performance.now();
			var duration = 4400; // ms

			function animateIphone(now) {
				var t = (now - startTime) / 1000;

				// Glide in (0s - 0.7s)
				if (t < 0.7) {
					var p = t / 0.7;
					var ease = 1 - Math.pow(1 - p, 3);
					card.style.transform = "translateX(" + ((1 - ease) * 120) + "vw) scale(" + (0.85 + ease * 0.15) + ")";
					card.style.opacity = ease;
				}
				// Hold with subtle floating shimmer (0.7s - 3.6s)
				else if (t < 3.6) {
					var floatY = Math.sin((t - 0.7) * 2.5) * 4;
					card.style.transform = "translateY(" + floatY + "px) scale(1)";
					card.style.opacity = 1;
				}
				// Glide out to left and fade (3.6s - 4.4s)
				else if (t < 4.4) {
					var exitP = (t - 3.6) / 0.8;
					var exitEase = Math.pow(exitP, 2.5);
					card.style.transform = "translateX(" + (-exitEase * 120) + "vw) scale(" + (1 - exitEase * 0.15) + ")";
					card.style.opacity = Math.max(0, 1 - exitP);
					overlay.style.opacity = Math.max(0, 1 - exitP);
				} else {
					if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
					return;
				}

				requestAnimationFrame(animateIphone);
			}

			requestAnimationFrame(animateIphone);
		}

		// 6. Antigravity 500 Tasks Milestone Zero-G Confetti Explosion [500T]
		function triggerAntigravity500TMilestone() {
			// Web Audio celebratory celestial arpeggio
			try {
				var AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (AudioCtx) {
					var actx = new AudioCtx();
					var arpeggio = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
					arpeggio.forEach(function (freq, idx) {
						var osc = actx.createOscillator();
						var gain = actx.createGain();
						osc.type = "sine";
						osc.frequency.setValueAtTime(freq, actx.currentTime + idx * 0.08);
						gain.gain.setValueAtTime(0, actx.currentTime + idx * 0.08);
						gain.gain.linearRampToValueAtTime(0.12, actx.currentTime + idx * 0.08 + 0.02);
						gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + idx * 0.08 + 0.7);
						osc.connect(gain);
						gain.connect(actx.destination);
						osc.start(actx.currentTime + idx * 0.08);
						osc.stop(actx.currentTime + idx * 0.08 + 0.75);
					});
				}
			} catch (e) {}

			var container = document.createElement("div");
			container.className = "antigravity-zero-g-blast";
			container.style.position = "fixed";
			container.style.left = "0";
			container.style.top = "0";
			container.style.width = "100vw";
			container.style.height = "100vh";
			container.style.pointerEvents = "none";
			container.style.zIndex = "9999999";
			container.style.overflow = "hidden";
			document.body.appendChild(container);

			// Milestone Neon HUD Banner
			var banner = document.createElement("div");
			banner.style.position = "fixed";
			banner.style.top = "28px";
			banner.style.left = "50%";
			banner.style.transform = "translateX(-50%) translateY(-25px) scale(0.9)";
			banner.style.background = "linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(30, 41, 59, 0.94))";
			banner.style.border = "2px solid #38bdf8";
			banner.style.boxShadow = "0 0 40px rgba(56, 189, 248, 0.5), 0 0 15px rgba(168, 85, 247, 0.35)";
			banner.style.borderRadius = "14px";
			banner.style.padding = "14px 28px";
			banner.style.textAlign = "center";
			banner.style.color = "#f8fafc";
			banner.style.fontFamily = "system-ui, -apple-system, sans-serif";
			banner.style.pointerEvents = "none";
			banner.style.zIndex = "10000000";
			banner.style.opacity = "0";
			banner.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
			banner.innerHTML = '<div style="font-size:0.75rem; font-weight:800; letter-spacing:0.16em; color:#38bdf8; text-transform:uppercase; margin-bottom:3px;">🚀 500 Tasks Milestone Unlocked 🏆</div>' +
				'<div style="font-size:1.35rem; font-weight:900; background:linear-gradient(90deg, #38bdf8, #c084fc, #fbbf24); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">ANTIGRAVITY ZERO-G CONFETTI [500T]</div>' +
				'<div style="font-size:0.8rem; color:#94a3b8; margin-top:3px;">Celebrating 500+ documented homelab tasks across the fleet!</div>';
			container.appendChild(banner);

			setTimeout(function () {
				banner.style.opacity = "1";
				banner.style.transform = "translateX(-50%) translateY(0) scale(1)";
			}, 30);

			setTimeout(function () {
				banner.style.opacity = "0";
				banner.style.transform = "translateX(-50%) translateY(-20px) scale(0.95)";
			}, 4800);

			function createAgyBadgeSvg(size) {
				var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				svg.setAttribute("viewBox", "0 0 100 100");
				svg.setAttribute("width", size);
				svg.setAttribute("height", size);
				svg.style.filter = "drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))";
				svg.innerHTML = '<polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="#0f172a" stroke="#38bdf8" stroke-width="4" />' +
					'<polygon points="50,18 82,34 82,66 50,82 18,66 18,34" fill="rgba(30, 41, 59, 0.85)" stroke="#c084fc" stroke-width="2" />' +
					'<path d="M50 26 L68 56 L56 56 L56 70 L44 70 L44 56 L32 56 Z" fill="url(#agyG)" />' +
					'<defs><linearGradient id="agyG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#c084fc"/></linearGradient></defs>' +
					'<text x="50" y="88" font-family="monospace" font-size="11" font-weight="900" fill="#38bdf8" text-anchor="middle">AGY</text>';
				return svg;
			}

			function createMilestoneBadgeSvg(size) {
				var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				svg.setAttribute("viewBox", "0 0 100 100");
				svg.setAttribute("width", size);
				svg.setAttribute("height", size);
				svg.style.filter = "drop-shadow(0 0 10px rgba(251, 191, 36, 0.75))";
				svg.innerHTML = '<circle cx="50" cy="50" r="44" fill="#1e293b" stroke="#fbbf24" stroke-width="5" />' +
					'<circle cx="50" cy="50" r="37" fill="rgba(15, 23, 42, 0.9)" stroke="#fef08a" stroke-dasharray="3,3" stroke-width="1.5" />' +
					'<text x="50" y="53" font-family="monospace" font-size="20" font-weight="900" fill="#fbbf24" text-anchor="middle">500T</text>' +
					'<text x="50" y="69" font-family="system-ui, sans-serif" font-size="8" font-weight="800" fill="#38bdf8" text-anchor="middle">TASKS</text>' +
					'<polygon points="50,14 52,19 57,19 53,22 55,27 50,24 45,27 47,22 43,19 48,19" fill="#fbbf24" />';
				return svg;
			}

			function createSparkleSvg(size, color) {
				var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				svg.setAttribute("viewBox", "0 0 60 60");
				svg.setAttribute("width", size);
				svg.setAttribute("height", size);
				svg.style.filter = "drop-shadow(0 0 6px " + color + ")";
				svg.innerHTML = '<path d="M30 0 Q30 30 60 30 Q30 30 30 60 Q30 30 0 30 Q30 30 30 0 Z" fill="' + color + '" />';
				return svg;
			}

			var numParticles = 54;
			var centerX = window.innerWidth / 2;
			var centerY = window.innerHeight * 0.52;
			var particles = [];

			for (var i = 0; i < numParticles; i++) {
				var type = i % 3;
				var size = (type === 0) ? (34 + Math.random() * 22) : (type === 1) ? (32 + Math.random() * 20) : (18 + Math.random() * 16);
				var el;
				if (type === 0) {
					el = createAgyBadgeSvg(size);
				} else if (type === 1) {
					el = createMilestoneBadgeSvg(size);
				} else {
					var colors = ["#38bdf8", "#c084fc", "#fbbf24", "#34d399", "#f43f5e"];
					el = createSparkleSvg(size, colors[i % colors.length]);
				}
				el.style.position = "absolute";
				el.style.left = (centerX - size / 2) + "px";
				el.style.top = (centerY - size / 2) + "px";
				el.style.willChange = "transform, opacity";
				container.appendChild(el);

				var angle = Math.random() * Math.PI * 2;
				var speed = 3.0 + Math.random() * 9.0;
				var vx = Math.cos(angle) * speed;
				var vy = Math.sin(angle) * speed - (1.5 + Math.random() * 3.5);
				var spin = (Math.random() - 0.5) * 8.0;

				particles.push({
					el: el,
					x: centerX - size / 2,
					y: centerY - size / 2,
					vx: vx,
					vy: vy,
					rotation: Math.random() * 360,
					spin: spin,
					opacity: 1,
					scale: 0.3 + Math.random() * 0.7,
					wobble: Math.random() * Math.PI * 2,
					decay: 0.0035 + Math.random() * 0.003
				});
			}

			function animateZeroG() {
				var alive = false;
				for (var j = 0; j < particles.length; j++) {
					var p = particles[j];
					p.x += p.vx;
					p.y += p.vy;
					p.vx *= 0.988;
					p.vy *= 0.988;
					p.vy -= 0.038; // Anti-gravity upward buoyancy!
					p.x += Math.sin(p.wobble) * 0.4;
					p.wobble += 0.04;
					p.rotation += p.spin;
					p.opacity -= p.decay;
					p.scale = Math.min(1.15, p.scale + 0.02);

					if (p.opacity > 0) {
						alive = true;
						p.el.style.transform = "translate3d(" + (p.x - centerX) + "px, " + (p.y - centerY) + "px, 0) rotate(" + p.rotation + "deg) scale(" + p.scale + ")";
						p.el.style.opacity = p.opacity;
					} else {
						p.el.style.opacity = "0";
					}
				}

				if (alive) {
					requestAnimationFrame(animateZeroG);
				} else {
					if (container.parentNode) container.parentNode.removeChild(container);
				}
			}

			requestAnimationFrame(animateZeroG);
		}

		// 7. 1984 Macintosh 128K Unveiling & Animated "hello." [MAC]
		function triggerMac1984() {
			// Web Audio 1984 Macintosh startup chord synthesis (F# major triad)
			try {
				var AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (AudioCtx) {
					var actx = new AudioCtx();
					var chordFreqs = [185.00, 233.08, 277.18, 369.99]; // F#3, A#3, C#4, F#4
					chordFreqs.forEach(function (freq) {
						var osc = actx.createOscillator();
						var gain = actx.createGain();
						var filter = actx.createBiquadFilter();
						osc.type = "sawtooth";
						filter.type = "lowpass";
						filter.frequency.setValueAtTime(850, actx.currentTime);
						filter.frequency.exponentialRampToValueAtTime(250, actx.currentTime + 1.8);
						osc.frequency.setValueAtTime(freq, actx.currentTime);
						gain.gain.setValueAtTime(0, actx.currentTime);
						gain.gain.linearRampToValueAtTime(0.09, actx.currentTime + 0.04);
						gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 2.1);
						osc.connect(filter);
						filter.connect(gain);
						gain.connect(actx.destination);
						osc.start(actx.currentTime);
						osc.stop(actx.currentTime + 2.2);
					});
				}
			} catch (e) {}

			var overlay = document.createElement("div");
			overlay.className = "mac-1984-overlay";

			var card = document.createElement("div");
			card.className = "mac-1984-card";

			card.innerHTML = [
				'<div class="mac-1984-bezel">',
				'  <div class="mac-crt-frame">',
				'    <div class="mac-crt-screen">',
				'      <div class="mac-crt-scanlines"></div>',
				'      <!-- Susan Kare Pixel Art Happy Mac -->',
				'      <svg class="mac-happy-icon" viewBox="0 0 24 24" width="28" height="28">',
				'        <rect x="2" y="2" width="20" height="20" rx="3" fill="#e2dacb" stroke="#000" stroke-width="1.5"/>',
				'        <rect x="6" y="7" width="2.5" height="3" fill="#000"/>',
				'        <rect x="15.5" y="7" width="2.5" height="3" fill="#000"/>',
				'        <line x1="12" y1="11" x2="12" y2="13.5" stroke="#000" stroke-width="1.5" stroke-linecap="round"/>',
				'        <path d="M 6.5 16 Q 12 20 17.5 16" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round"/>',
				'      </svg>',
				'      <!-- Authentic Smooth Cursive "hello." Calligraphic Vector -->',
				'      <svg class="mac-hello-svg" viewBox="0 0 320 140">',
				'        <path class="mac-hello-stroke" d="M 38 98 C 38 72 45 28 58 28 C 68 28 64 62 58 108 C 65 84 82 72 94 82 C 102 88 100 102 96 108 C 102 92 118 80 128 88 C 134 94 126 104 118 108 C 114 108 126 108 136 100 C 144 84 154 30 166 30 C 174 30 168 64 162 108 C 170 84 180 30 192 30 C 200 30 194 64 188 108 C 196 90 212 80 224 88 C 234 96 226 108 216 108 C 204 108 200 96 210 88 C 220 80 236 92 246 98 M 258 106 A 3.5 3.5 0 1 1 258 105.9 Z"/>',
				'      </svg>',
				'    </div>',
				'  </div>',
				'  <div class="mac-floppy-slot"></div>',
				'  <!-- Authentic 6-Stripe Rainbow Apple Logo with Separate Green Leaf -->',
				'  <svg class="mac-apple-rainbow" viewBox="0 0 34 44" width="22" height="28" style="position:absolute;bottom:16px;left:24px;">',
				'    <path d="M 18.5 1 C 22.5 2 24.5 6 24 10 C 19.5 10 17 6 18.5 1 Z" fill="#61bb46"/>',
				'    <defs>',
				'      <clipPath id="macAppleBodyClip">',
				'        <path d="M 17 12.5 C 13.5 12.5 11.8 14.5 9.5 14.5 C 6.8 14.5 3.5 12.2 0 17.5 C -3.8 23.5 -1.2 33.5 3.5 40 C 5.5 42.8 7.8 44 10.8 44 C 13.5 44 14.8 42.5 17.5 42.5 C 20.2 42.5 21.2 44 24.2 44 C 27.2 44 29.5 41.5 31.5 38.5 C 33.2 36 34.2 33 34.5 31.5 C 29.5 29.5 28.5 23 32.2 19.5 C 29.5 15.5 25.2 14.5 23.5 14.5 C 20.5 14.5 19.2 16 17 12.5 Z"/>',
				'      </clipPath>',
				'    </defs>',
				'    <g clip-path="url(#macAppleBodyClip)">',
				'      <rect x="-10" y="12" width="55" height="5.5" fill="#61bb46"/>',
				'      <rect x="-10" y="17.5" width="55" height="5.5" fill="#fdb827"/>',
				'      <rect x="-10" y="23" width="55" height="5.5" fill="#f5821f"/>',
				'      <rect x="-10" y="28.5" width="55" height="5.5" fill="#e03a3e"/>',
				'      <rect x="-10" y="34" width="55" height="5.5" fill="#963d97"/>',
				'      <rect x="-10" y="39.5" width="55" height="6.5" fill="#0098db"/>',
				'    </g>',
				'  </svg>',
				'</div>',
				'<div class="mac-tagline">&ldquo;The computer for the rest of us.&rdquo;</div>',
				'<div class="mac-subline">January 24, 1984 &bull; Flint Center, Cupertino</div>'
			].join("");

			overlay.appendChild(card);
			document.body.appendChild(overlay);

			setTimeout(function () {
				overlay.classList.add("show");
			}, 30);

			var startTime = performance.now();

			function animateMac(now) {
				var t = (now - startTime) / 1000;
				if (t < 0.7) {
					var p = t / 0.7;
					var ease = 1 - Math.pow(1 - p, 3);
					card.style.transform = "scale(" + (0.8 + ease * 0.2) + ") translateY(" + ((1 - ease) * 40) + "px)";
					card.style.opacity = ease;
				} else if (t < 4.0) {
					var floatY = Math.sin((t - 0.7) * 2.2) * 3;
					card.style.transform = "translateY(" + floatY + "px) scale(1)";
					card.style.opacity = "1";
				} else if (t < 4.8) {
					var exitP = (t - 4.0) / 0.8;
					var exitEase = Math.pow(exitP, 2);
					card.style.transform = "scale(" + (1 - exitEase * 0.15) + ") translateY(" + (exitEase * -35) + "px)";
					card.style.opacity = Math.max(0, 1 - exitP);
					overlay.style.opacity = Math.max(0, 1 - exitP);
				} else {
					if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
					return;
				}
				requestAnimationFrame(animateMac);
			}

			requestAnimationFrame(animateMac);
		}

		// 8. Universal Multi-Seasonal Theme Engine (Christmas, Thanksgiving, Valentine's & Mobile Shake)
		var seasonalParticleAnimId = null;
		var seasonalCanvas = null;
		var seasonalToastTimer = null;
		var suppressSeasonalToast = false; // True while the page-load auto-scheduler applies a theme: arrival is never announced

		var ALL_SEASONAL_THEMES = ["christmas-theme", "thanksgiving-theme", "valentines-theme", "halloween-theme", "stpatricks-theme", "patriotic-theme", "winter-theme"];

		function clearAllSeasonalThemes() {
			ALL_SEASONAL_THEMES.forEach(function (t) {
				document.body.classList.remove(t);
				document.documentElement.classList.remove(t);
			});
			stopSeasonalParticles();
		}

		// Themed favicon: the tab icon follows whichever palette is on display.
		// Every seasonal theme ships a matching favicon-<name>.svg,
		// favicon-<name>.ico and apple-touch-icon-<name>.png recolored from
		// that theme's own palette; the standard palette uses the original
		// unthemed assets. Called from every theme-apply path (scheduler,
		// setSeasonalTheme, shake-off, palette QA cycler) and kept current
		// by the class observer installed next to the scheduler call below.
		function syncThemedFavicon() {
			if (!document.body) return;
			var activeTheme = null;
			for (var fi = 0; fi < ALL_SEASONAL_THEMES.length; fi++) {
				if (document.body.classList.contains(ALL_SEASONAL_THEMES[fi])) {
					activeTheme = ALL_SEASONAL_THEMES[fi].slice(0, -6); // strip "-theme"
					break;
				}
			}
			var suffix = activeTheme ? "-" + activeTheme : "";
			var iconTargets = [
				{ selector: "link[rel=\"icon\"][type=\"image/svg+xml\"]", href: "favicon" + suffix + ".svg" },
				{ selector: "link[rel=\"icon\"][sizes=\"any\"]", href: "favicon" + suffix + ".ico" },
				{ selector: "link[rel=\"apple-touch-icon\"]", href: "apple-touch-icon" + suffix + ".png" }
			];
			iconTargets.forEach(function (target) {
				var link = document.querySelector(target.selector);
				if (link && link.getAttribute("href") !== target.href) {
					link.setAttribute("href", target.href);
				}
			});
		}

		// Themed headshot: Andrew's suit and tie follow the seasonal
		// palette (green suit + red tie at Christmas, pink at Valentine's,
		// royal blue + red for patriotic week, and so on). Every theme
		// ships images/andrewvanek-<name>.jpg recolored from the original
		// headshot with the face untouched; standard uses the original.
		// Also pushes the active theme into the Class & Service Desk Bot
		// iframe (Cloud Run) so its panel matches the page around it.
		function syncThemedAvatar() {
			if (!document.body) return;
			var activeTheme = null;
			for (var ai = 0; ai < ALL_SEASONAL_THEMES.length; ai++) {
				if (document.body.classList.contains(ALL_SEASONAL_THEMES[ai])) {
					activeTheme = ALL_SEASONAL_THEMES[ai].slice(0, -6);
					break;
				}
			}
			var src = "images/andrewvanek" + (activeTheme ? "-" + activeTheme : "") + ".jpg";
			var avatars = document.querySelectorAll("img.headerimg, img[data-themed-avatar]");
			for (var av = 0; av < avatars.length; av++) {
				if (avatars[av].getAttribute("src") !== src) avatars[av].setAttribute("src", src);
			}
			var botSrc = "images/bot-avatar-" + (activeTheme || "standard") + ".png";
			var botAvatars = document.querySelectorAll("img[data-themed-bot-avatar]");
			for (var ba = 0; ba < botAvatars.length; ba++) {
				if (botAvatars[ba].getAttribute("src") !== botSrc) botAvatars[ba].setAttribute("src", botSrc);
			}
			var botFrame = document.getElementById("cloud-chat-iframe");
			if (botFrame && botFrame.contentWindow) {
				try {
					botFrame.contentWindow.postMessage(
						{ type: "portfolio-theme", theme: activeTheme || "standard" },
						"https://personal-chat-162231318915.us-central1.run.app"
					);
				} catch (e) {}
				if (!botFrame.__themeSyncBound) {
					botFrame.__themeSyncBound = true;
					botFrame.addEventListener("load", function () { syncThemedAvatar(); });
				}
			}
		}

		// The embedded bot panel asks for the active theme once its
		// listener is ready; answer with a fresh sync.
		window.addEventListener("message", function (event) {
			if (event.origin !== "https://personal-chat-162231318915.us-central1.run.app") return;
			if (event.data && event.data.type === "portfolio-theme-request") syncThemedAvatar();
		});

		function showSeasonalToast(msg) {
			if (suppressSeasonalToast) return;
			if (document.documentElement.classList.contains("karaoke-standalone")) return;
			var toast = document.getElementById("seasonal-theme-toast");
			if (!toast) {
				toast = document.createElement("div");
				toast.id = "seasonal-theme-toast";
				toast.className = "seasonal-toast-banner";
				toast.setAttribute("role", "status");
				toast.setAttribute("aria-live", "polite");
				document.body.appendChild(toast);
			}
			toast.textContent = String(msg).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
			toast.classList.add("is-visible");
			if (seasonalToastTimer) window.clearTimeout(seasonalToastTimer);
			seasonalToastTimer = window.setTimeout(function () {
				toast.classList.remove("is-visible");
			}, 3200);
		}

		function startSeasonalParticles(type) {
			if (document.documentElement.classList.contains("karaoke-standalone")) return;
			if (seasonalCanvas) stopSeasonalParticles();

			seasonalCanvas = document.createElement("canvas");
			seasonalCanvas.id = "seasonal-particle-canvas";
			seasonalCanvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(seasonalCanvas);
			var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

			var ctx = seasonalCanvas.getContext("2d");
			var width = (seasonalCanvas.width = window.innerWidth);
			var height = (seasonalCanvas.height = window.innerHeight);

			window.addEventListener("resize", function () {
				if (!seasonalCanvas) return;
				width = seasonalCanvas.width = window.innerWidth;
				height = seasonalCanvas.height = window.innerHeight;
				if (prefersReducedMotion) renderParticles(false);
			});

			// Pre-render each snow colour once as a classic six-pointed outline.
			// The animation then only drawImage()s sprites instead of rebuilding
			// dozens of branched paths on every frame.
			function makeSnowflakeSprite(rgb) {
				var sprite = document.createElement("canvas");
				sprite.width = sprite.height = 64;
				var g = sprite.getContext("2d");
				g.translate(32, 32);
				g.lineCap = "round";
				g.lineJoin = "round";
				g.beginPath();
				for (var arm = 0; arm < 6; arm++) {
					g.save();
					g.rotate((arm * Math.PI) / 3);
					g.moveTo(0, 0);
					g.lineTo(0, -27);
					// Two pairs of angled branches give the familiar fir-tree arm.
					g.moveTo(0, -13); g.lineTo(-8, -21);
					g.moveTo(0, -13); g.lineTo(8, -21);
					g.moveTo(0, -20); g.lineTo(-6, -27);
					g.moveTo(0, -20); g.lineTo(6, -27);
					g.restore();
				}
				// Pale halo first, navy core second, over the same path: the
				// navy reads against the light page background, and the halo
				// keeps the outline visible over dark nav/footer areas.
				g.strokeStyle = "rgba(224, 242, 254, 0.9)";
				g.lineWidth = 6.5;
				g.stroke();
				g.strokeStyle = "rgba(" + rgb + ", 0.95)";
				g.lineWidth = 3.4;
				g.stroke();
				return sprite;
			}
			var snowflakeSprites = {
				"30, 58, 138": makeSnowflakeSprite("30, 58, 138"),
				"29, 78, 216": makeSnowflakeSprite("29, 78, 216")
			};

			var particles = [];
			// Snow falls heavier than the other seasons (90 flakes, up from
			// 60); sprite drawImage keeps the extra flakes cheap.
			var numParticles = (type === "christmas" || type === "winter") ? 90 : 60;

			for (var i = 0; i < numParticles; i++) {
				if (type === "thanksgiving") {
					// Golden Autumn Falling Leaves
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						size: 8 + Math.random() * 8,
						speedY: 0.8 + Math.random() * 1.5,
						speedX: 0.5 + Math.random() * 1.0,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.02 + Math.random() * 0.03,
						rot: Math.random() * 360,
						rotSpeed: (Math.random() - 0.5) * 3,
						color: (Math.random() > 0.5) ? "#d97706" : (Math.random() > 0.5 ? "#b45309" : "#dc2626")
					});
				} else if (type === "halloween") {
					// Pumpkin and amber autumn leaves
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						size: 6 + Math.random() * 8,
						speedY: 0.8 + Math.random() * 1.5,
						speedX: 0.4 + Math.random() * 0.8,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.02 + Math.random() * 0.03,
						rot: Math.random() * 360,
						rotSpeed: (Math.random() - 0.5) * 3,
						color: Math.random() > 0.5 ? "#f97316" : "#fbbf24"
					});
				} else if (type === "valentines") {
					// Floating Hearts & Sparkles
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						size: 6 + Math.random() * 7,
						speedY: -(0.5 + Math.random() * 1.2), // float upward!
						speedX: (Math.random() - 0.5) * 0.8,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.02 + Math.random() * 0.02,
						opacity: 0.5 + Math.random() * 0.45,
						color: (Math.random() > 0.5) ? "#f43f5e" : "#fb7185"
					});
				} else if (type === "stpatricks") {
					// Emerald and gold floating sparkles
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						size: 3 + Math.random() * 4,
						speedY: -(0.3 + Math.random() * 0.8),
						speedX: (Math.random() - 0.5) * 0.7,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.02 + Math.random() * 0.03,
						opacity: 0.55 + Math.random() * 0.4,
						color: Math.random() > 0.5 ? "#22c55e" : "#facc15"
					});
				} else if (type === "patriotic") {
					// Red, white, and blue falling confetti
					var colors = ["#dc2626", "#ffffff", "#2563eb"];
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						width: 3 + Math.random() * 4,
						height: 7 + Math.random() * 8,
						speedY: 0.9 + Math.random() * 1.6,
						speedX: (Math.random() - 0.5) * 0.8,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.02 + Math.random() * 0.03,
						rot: Math.random() * 360,
						rotSpeed: (Math.random() - 0.5) * 4,
						color: colors[Math.floor(Math.random() * colors.length)]
					});
				} else {
					// Christmas & Winter: navy snowfall, 50% larger flakes
					// (radius 9-20.25px, was 6-13.5px) in deep navy / royal
					// blue so they read against the light page background
					particles.push({
						x: Math.random() * width,
						y: Math.random() * height,
						radius: 9 + Math.random() * 11.25,
						speedY: 0.6 + Math.random() * 1.6,
						speedX: (Math.random() - 0.5) * 0.6,
						wobble: Math.random() * Math.PI * 2,
						wobbleSpeed: 0.015 + Math.random() * 0.02,
						rot: Math.random() * Math.PI * 2,
						rotSpeed: (Math.random() - 0.5) * 0.004,
						opacity: 0.85 + Math.random() * 0.15,
						color: (Math.random() > 0.4) ? "30, 58, 138" : "29, 78, 216"
					});
				}
			}

			function renderParticles(animate) {
				if (!seasonalCanvas) return;
				ctx.clearRect(0, 0, width, height);

				particles.forEach(function (p) {
					p.wobble += p.wobbleSpeed;

					if (type === "thanksgiving" || type === "halloween") {
						p.y += p.speedY;
						p.x += Math.sin(p.wobble) * 1.2 + p.speedX;
						p.rot += p.rotSpeed;

						if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
						if (p.x > width + 20) p.x = -20;
						if (p.x < -20) p.x = width + 20;

						ctx.save();
						ctx.translate(p.x, p.y);
						ctx.rotate((p.rot * Math.PI) / 180);
						ctx.fillStyle = p.color;
						ctx.beginPath();
						ctx.ellipse(0, 0, p.size, p.size * 0.45, Math.PI / 4, 0, Math.PI * 2);
						ctx.fill();
						ctx.restore();
					} else if (type === "valentines") {
						p.y += p.speedY;
						p.x += Math.sin(p.wobble) * 0.8 + p.speedX;

						if (p.y < -20) { p.y = height + 20; p.x = Math.random() * width; }
						if (p.x > width + 20) p.x = -20;
						if (p.x < -20) p.x = width + 20;

						ctx.fillStyle = p.color;
						ctx.globalAlpha = p.opacity;
						ctx.beginPath();
						var h = p.size;
						ctx.moveTo(p.x, p.y);
						ctx.bezierCurveTo(p.x - h / 2, p.y - h / 2, p.x - h, p.y + h / 3, p.x, p.y + h);
						ctx.bezierCurveTo(p.x + h, p.y + h / 3, p.x + h / 2, p.y - h / 2, p.x, p.y);
						ctx.fill();
						ctx.globalAlpha = 1.0;
					} else if (type === "stpatricks") {
						p.y += p.speedY;
						p.x += Math.sin(p.wobble) * 0.8 + p.speedX;
						if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
						if (p.x > width + 12) p.x = -12;
						if (p.x < -12) p.x = width + 12;
						ctx.save();
						ctx.translate(p.x, p.y);
						ctx.rotate(p.wobble);
						ctx.globalAlpha = p.opacity;
						ctx.fillStyle = p.color;
						ctx.beginPath();
						ctx.moveTo(0, -p.size);
						ctx.lineTo(p.size * 0.35, -p.size * 0.35);
						ctx.lineTo(p.size, 0);
						ctx.lineTo(p.size * 0.35, p.size * 0.35);
						ctx.lineTo(0, p.size);
						ctx.lineTo(-p.size * 0.35, p.size * 0.35);
						ctx.lineTo(-p.size, 0);
						ctx.lineTo(-p.size * 0.35, -p.size * 0.35);
						ctx.closePath();
						ctx.fill();
						ctx.restore();
						ctx.globalAlpha = 1.0;
					} else if (type === "patriotic") {
						p.y += p.speedY;
						p.x += p.speedX + Math.sin(p.wobble) * 0.7;
						p.rot += p.rotSpeed;
						if (p.y > height + 16) { p.y = -16; p.x = Math.random() * width; }
						if (p.x > width + 16) p.x = -16;
						if (p.x < -16) p.x = width + 16;
						ctx.save();
						ctx.translate(p.x, p.y);
						ctx.rotate((p.rot * Math.PI) / 180);
						ctx.fillStyle = p.color;
						ctx.globalAlpha = 0.85;
						ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
						ctx.restore();
						ctx.globalAlpha = 1.0;
					} else {
						if (animate !== false) {
							p.y += p.speedY;
							p.x += p.speedX + Math.sin(p.wobble) * 0.7;
							p.rot += p.rotSpeed;
						}
						if (p.y > height + 24) { p.y = -24; p.x = Math.random() * width; }
						if (p.x > width + 24) p.x = -24;
						if (p.x < -24) p.x = width + 24;

						ctx.save();
						ctx.translate(p.x, p.y);
						ctx.rotate(p.rot);
						ctx.globalAlpha = p.opacity;
						ctx.drawImage(snowflakeSprites[p.color], -p.radius, -p.radius, p.radius * 2, p.radius * 2);
						ctx.restore();
					}
				});

				if (animate !== false) seasonalParticleAnimId = requestAnimationFrame(renderParticles);
			}

			// Reduced-motion visitors get one still snowfall, not a falling loop.
			if (prefersReducedMotion) renderParticles(false);
			else seasonalParticleAnimId = requestAnimationFrame(renderParticles);
		}

		function stopSeasonalParticles() {
			if (seasonalParticleAnimId) {
				cancelAnimationFrame(seasonalParticleAnimId);
				seasonalParticleAnimId = null;
			}
			if (seasonalCanvas && seasonalCanvas.parentNode) {
				seasonalCanvas.parentNode.removeChild(seasonalCanvas);
				seasonalCanvas = null;
			}
		}

		function setSeasonalTheme(themeName, forceState) {
			var themeClass = themeName + "-theme";
			var isCurrentActive = document.body.classList.contains(themeClass);

			if (forceState === false || (isCurrentActive && forceState !== true)) {
				// Turn OFF
				clearAllSeasonalThemes();
				try {
					sessionStorage.setItem("portfolio_seasonal_theme", "none");
				} catch (e) {}
				showSeasonalToast("✨ Seasonal theme turned off. Standard portfolio palette restored.");
				syncThemedFavicon();
				syncThemedAvatar();
				return false;
			}

			// Turn ON
			clearAllSeasonalThemes();
			document.body.classList.add(themeClass);
			document.documentElement.classList.add(themeClass);
			try {
				sessionStorage.setItem("portfolio_seasonal_theme", themeName);
			} catch (e) {}

			if (themeName === "thanksgiving") {
				startSeasonalParticles("thanksgiving");
				showSeasonalToast("🦃 <strong>Thanksgiving Harvest Active!</strong> Amber foliage & autumn leaves. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else if (themeName === "valentines") {
				startSeasonalParticles("valentines");
				showSeasonalToast("💖 <strong>Valentine's Day Active!</strong> Rose & ruby theme with floating hearts. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else if (themeName === "halloween") {
				startSeasonalParticles("halloween");
				showSeasonalToast("🎃 <strong>Halloween Mode Active!</strong> Pumpkin and amber leaves. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else if (themeName === "stpatricks") {
				startSeasonalParticles("stpatricks");
				showSeasonalToast("☘️ <strong>St. Patrick's Day Mode Active!</strong> Emerald and gold sparkles. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else if (themeName === "patriotic") {
				startSeasonalParticles("patriotic");
				showSeasonalToast("🇺🇸 <strong>Patriotic Mode Active!</strong> Red, white, and blue confetti. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else if (themeName === "winter") {
				startSeasonalParticles("winter");
				showSeasonalToast("❄️ <strong>Winter Mode Active!</strong> Icy blue and silver with snowfall. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			} else {
				startSeasonalParticles("christmas");
				showSeasonalToast("🎄 <strong>Christmas Mode Active!</strong> Evergreen navbar, berry red accents & navy snow. <em>(Shake a supported device or tap Secrets to turn off)</em>");
			}
			syncThemedFavicon();
			syncThemedAvatar();
			return true;
		}

		// Calendar Auto-Scheduler (Detects time of year automatically!)
		function autoScheduleSeasonalTheme() {
			suppressSeasonalToast = true;
			try {
				var savedTheme = sessionStorage.getItem("portfolio_seasonal_theme");
				if (savedTheme === "none") { suppressSeasonalToast = false; return; } // Explicitly dismissed by visitor
				if (savedTheme && ALL_SEASONAL_THEMES.indexOf(savedTheme + "-theme") !== -1) {
					setSeasonalTheme(savedTheme, true);
					suppressSeasonalToast = false;
					return;
				}
			} catch (e) {}

			var now = new Date();
			var month = now.getMonth(); // 0 = Jan, 10 = Nov, 11 = Dec
			var day = now.getDate();

			// Thanksgiving / Autumn Harvest: Nov 18 - Nov 30 (ACTIVE RIGHT NOW!)
			if (month === 10 && day >= 18 && day <= 30) {
				setSeasonalTheme("thanksgiving", true);
			}
			// Christmas & Winter Holidays: Dec 1 - Jan 6
			else if ((month === 11) || (month === 0 && day <= 6)) {
				setSeasonalTheme("christmas", true);
			}
			// Winter: Jan 7 - Feb 6
			else if ((month === 0 && day >= 7) || (month === 1 && day <= 6)) {
				setSeasonalTheme("winter", true);
			}
			// Valentine's Day: Feb 7 - Feb 15
			else if (month === 1 && day >= 7 && day <= 15) {
				setSeasonalTheme("valentines", true);
			}
			// Halloween: Oct 1 - Oct 31
			else if (month === 9 && day >= 1 && day <= 31) {
				setSeasonalTheme("halloween", true);
			}
			// St. Patrick's Day: Mar 10 - Mar 17
			else if (month === 2 && day >= 10 && day <= 17) {
				setSeasonalTheme("stpatricks", true);
			}
			// Patriotic week: Jul 1 - Jul 7
			else if (month === 6 && day >= 1 && day <= 7) {
				setSeasonalTheme("patriotic", true);
			}
			suppressSeasonalToast = false;
		}

		autoScheduleSeasonalTheme();

		// Point the favicon at the palette the scheduler just applied, then
		// keep it following the displayed theme: any class change on <html>
		// or <body> re-syncs the icon, whichever path applied the theme.
		syncThemedFavicon();
		syncThemedAvatar();
		if (window.MutationObserver) {
			var faviconThemeObserver = new MutationObserver(function () { syncThemedFavicon(); syncThemedAvatar(); });
			faviconThemeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
			if (document.body) faviconThemeObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
		}

		// Private palette QA cycler (desktop debugging aid; in-memory only, never stored anywhere)
		(function initPaletteQaCycler() {
			var qaDesktopQuery = window.matchMedia("(min-width: 1025px) and (hover: hover) and (pointer: fine)");
			if (!qaDesktopQuery.matches) return;

			var qaPaletteNames = ALL_SEASONAL_THEMES.map(function (t) { return t.slice(0, -6); }); // strip "-theme"
			var qaTriggerWord = "theme";
			var qaBuffer = "";

			function qaCurrentStateIndex() {
				for (var i = 0; i < ALL_SEASONAL_THEMES.length; i++) {
					if (document.body.classList.contains(ALL_SEASONAL_THEMES[i])) return i + 1;
				}
				return 0; // 0 = standard palette (no seasonal class); 1..n = qaPaletteNames index + 1
			}

			function qaApplyPalette(name) {
				suppressSeasonalToast = true;
				clearAllSeasonalThemes();
				if (name) {
					document.body.classList.add(name + "-theme");
					document.documentElement.classList.add(name + "-theme");
					startSeasonalParticles(name);
				}
				syncThemedFavicon();
				syncThemedAvatar();
				suppressSeasonalToast = false;
			}

			function qaAdvancePalette() {
				var stateCount = qaPaletteNames.length + 1;
				var nextIndex = (qaCurrentStateIndex() + 1) % stateCount;
				qaApplyPalette(nextIndex === 0 ? null : qaPaletteNames[nextIndex - 1]);
			}

			function qaIsEditableTarget(target) {
				if (!target) return false;
				var tag = target.tagName ? target.tagName.toLowerCase() : "";
				if (tag === "input" || tag === "textarea" || tag === "select") return true;
				if (target.isContentEditable) return true;
				if (target.closest && target.closest("input, textarea, select, [contenteditable], form, .portfolio-chat, .portfolio-phone, .portfolio-chat-panel, .portfolio-phone-panel")) return true;
				return false;
			}

			document.addEventListener("keydown", function (e) {
				if (!qaDesktopQuery.matches) return;
				if (qaIsEditableTarget(e.target)) { qaBuffer = ""; return; }
				if (e.ctrlKey || e.altKey || e.metaKey) { qaBuffer = ""; return; }
				if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta") return;
				if (e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) {
					qaBuffer = (qaBuffer + e.key.toLowerCase()).slice(-qaTriggerWord.length);
					if (qaBuffer === qaTriggerWord) {
						qaBuffer = "";
						qaAdvancePalette();
					}
				} else {
					qaBuffer = "";
				}
			});
		})();

		// Mobile Device Shake Detection (Shake phone to toggle/turn off active theme!)
		function initDeviceShakeToToggle() {
			var lastX, lastY, lastZ;
			var lastTime = 0;
			var shakeThreshold = 22; // m/s^2 delta

			window.addEventListener("devicemotion", function (e) {
				var current = e.accelerationIncludingGravity;
				if (!current) return;
				var now = performance.now();
				if ((now - lastTime) > 100) {
					var diffTime = now - lastTime;
					lastTime = now;

					if (lastX !== undefined) {
						var deltaX = Math.abs(current.x - lastX);
						var deltaY = Math.abs(current.y - lastY);
						var deltaZ = Math.abs(current.z - lastZ);
						var speed = (deltaX + deltaY + deltaZ) / diffTime * 1000;

						if (speed > shakeThreshold) {
							// Check if any seasonal theme is active
							var hasActiveTheme = false;
							ALL_SEASONAL_THEMES.forEach(function (t) {
								if (document.body.classList.contains(t)) hasActiveTheme = true;
							});

							if (hasActiveTheme) {
								clearAllSeasonalThemes();
								try {
									sessionStorage.setItem("portfolio_seasonal_theme", "none");
								} catch (err) {}
								syncThemedFavicon();
								showSeasonalToast("📱 <strong>Shook Phone!</strong> Seasonal theme deactivated.");
							}
						}
					}

					lastX = current.x;
					lastY = current.y;
					lastZ = current.z;
				}
			}, { passive: true });
		}

		initDeviceShakeToToggle();

		// Unified Global Easter Egg Dispatcher API
		window.PortfolioEasterEggs = {
			trigger: function (name) {
				var key = (name || "").toLowerCase().trim();
				if (key === "andrew") { triggerFaviconExplosion(); return true; }
				if (key === "apple") { triggerAppleRain(); return true; }
				if (key === "windows") { triggerWindowsZoom(); return true; }
				if (key === "android") { triggerAndroidSurprise(); return true; }
				if (key === "iphone") { triggerIphoneEntrance(); return true; }
				if (key === "500t" || key === "500 tasks") { triggerAntigravity500TMilestone(); return true; }
				if (key === "mac" || key === "macintosh" || key === "1984") { triggerMac1984(); return true; }
				if (key === "christmas" || key === "xmas") { setSeasonalTheme("christmas"); return true; }
				if (key === "thanksgiving" || key === "autumn" || key === "harvest") { setSeasonalTheme("thanksgiving"); return true; }
				if (key === "valentines" || key === "valentine" || key === "hearts") { setSeasonalTheme("valentines"); return true; }
				if (key === "halloween" || key === "spooky") { setSeasonalTheme("halloween"); return true; }
				if (key === "stpatricks" || key === "shamrock") { setSeasonalTheme("stpatricks"); return true; }
				if (key === "patriotic" || key === "july4") { setSeasonalTheme("patriotic"); return true; }
				if (key === "winter") { setSeasonalTheme("winter"); return true; }
				return false;
			},
			list: [
				{ id: "thanksgiving", name: "Thanksgiving Harvest 🦃", code: "thanksgiving", desc: "Autumn amber palette with falling golden leaves (Active for late Nov!)" },
				{ id: "christmas", name: "Christmas Mode 🎄", code: "christmas", desc: "Evergreen navbar, berry red accents & lightly light-blue snowfall" },
				{ id: "winter", name: "Winter ❄️", code: "winter", desc: "Icy blue and silver palette with the snowfall particle effect (Jan 7–Feb 6)" },
				{ id: "valentines", name: "Valentine's Day 💖", code: "valentines", desc: "Rose & ruby palette inversion with floating hearts & sparkles" },
				{ id: "halloween", name: "Halloween 🎃", code: "halloween", desc: "Near-black and deep purple with pumpkin orange and falling amber leaves" },
				{ id: "stpatricks", name: "St. Patrick's Day ☘️", code: "stpatricks", desc: "Emerald green and gold with floating sparkles (Mar 10–17)" },
				{ id: "patriotic", name: "Patriotic Week 🇺🇸", code: "patriotic", desc: "Midnight navy with red, white, and blue confetti (Jul 1–7)" },
				{ id: "mac", name: "Macintosh 1984 🖥️", code: "mac", desc: "Authentic 1984 Mac 128K, CRT 'hello.', 6-color Apple logo & startup chime" },
				{ id: "andrew", name: "Andrew Logo Blast 🚀", code: "andrew", desc: "Radial particle fireworks explosion of website logo" },
				{ id: "500t", name: "500 Tasks Milestone 🏆", code: "500t", desc: "Antigravity CLI zero-G confetti celebration & synth arpeggio" },
				{ id: "iphone", name: "iPhone 2007 📱", code: "iphone", desc: "Steve Jobs keynote tribute & classic original iPhone silhouette" },
				{ id: "apple", name: "Apple Rain 🍎", code: "apple", desc: "Cascading apples, green apples & 1984 monospace rain" },
				{ id: "windows", name: "Windows 10 🪟", code: "windows", desc: "Expanding illuminated Windows 10 logo zoom & fade" },
				{ id: "android", name: "Android Bugdroid 🤖", code: "android", desc: "Bugdroid backflip with sweet dessert shower" }
			]
		};

		// 9. Footer Secrets & Easter Eggs Discovery Drawer
		function initFooterEasterEggDiscovery() {
			var pageFooters = document.querySelectorAll("footer:not(.commendation-footer):not(.search-card-footer)");
			var footer = pageFooters.length ? pageFooters[pageFooters.length - 1] : null;
			if (!footer || document.getElementById("footer-easter-egg-btn")) return;

			var btn = document.createElement("button");
			btn.type = "button";
			btn.id = "footer-easter-egg-btn";
			btn.className = "footer-easter-egg-btn";
			btn.setAttribute("aria-label", "Explore interactive secrets & easter eggs");
			btn.innerHTML = '🎁 Secrets &amp; Easter Eggs <span class="egg-count-badge">14</span>';

			footer.appendChild(btn);

			// Modal Backdrop & Drawer
			var backdrop = document.createElement("div");
			backdrop.className = "easter-drawer-backdrop";
			backdrop.id = "easter-drawer-backdrop";

			var modal = document.createElement("div");
			modal.className = "easter-drawer-modal";

			var headerHtml = [
				'<div class="easter-drawer-header">',
				'  <div>',
				'    <h3>🎁 Secrets &amp; Seasonal Themes</h3>',
				'    <p style="margin:4px 0 0; font-size:0.85rem; color:#94a3b8;">Type any keyword anywhere on desktop, search for it, or tap a pill below to launch. Shake support varies by device.</p>',
				'  </div>',
				'  <button type="button" class="easter-drawer-close" aria-label="Close dialog">&times;</button>',
				'</div>'
			].join("");

			var pillsHtml = window.PortfolioEasterEggs.list.map(function (item) {
				return [
					'<div class="easter-pill-card" data-code="' + item.code + '">',
					'  <div class="easter-pill-card-title">',
					'    <span>' + item.name + '</span>',
					'    <span class="easter-pill-card-code">' + item.code + '</span>',
					'  </div>',
					'  <div class="easter-pill-card-desc">' + item.desc + '</div>',
					'  <button type="button" class="easter-pill-launch-btn">Launch &rarr;</button>',
					'</div>'
				].join("");
			}).join("");

			modal.innerHTML = headerHtml + '<div class="easter-pill-grid">' + pillsHtml + '</div>';
			backdrop.appendChild(modal);
			document.body.appendChild(backdrop);

			function openDrawer() {
				backdrop.classList.add("active");
			}

			function closeDrawer() {
				backdrop.classList.remove("active");
			}

			btn.addEventListener("click", openDrawer);

			var closeBtn = modal.querySelector(".easter-drawer-close");
			if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

			backdrop.addEventListener("click", function (e) {
				if (e.target === backdrop) closeDrawer();
			});

			window.addEventListener("keydown", function (e) {
				if (e.key === "Escape" && backdrop.classList.contains("active")) {
					closeDrawer();
				}
			});

			modal.querySelectorAll(".easter-pill-card").forEach(function (card) {
				card.addEventListener("click", function () {
					var code = card.getAttribute("data-code");
					closeDrawer();
					setTimeout(function () {
						window.PortfolioEasterEggs.trigger(code);
					}, 180);
				});
			});
		}

		initFooterEasterEggDiscovery();

	}

	function initialize() {
		createResponsiveNavigation();
		createContactTools();
		createChat();
		initHomeTelemetry();
		initTrafficGeo();
		initWeatherWidget();
		initTechAnalogies();
		initCockpitCluster();
		initOsTracker();
		initNavPlasmaWaves();
		initEstAnalogClock();
		initGlobalInternetRadar();
		initDedicatedDeskClock();
		initAllEasterEggs();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initialize);
	} else {
		initialize();
	}
}());
