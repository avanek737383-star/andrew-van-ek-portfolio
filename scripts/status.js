/* Essential Services Status — plain-language health board.
   Sources (all read-only, all already used elsewhere on this site):
   - Gateway /website-chat/stats (same feed the chat widget polls): chatbot, SMS AI,
     phone hotline, training state, and the GPU/VRAM telemetry in its "system" block.
   - Gateway /website-chat/room-sensors (same feed as Stats for Nerds, with the
     site's own /api/room-sensors relay as fallback): Circuit Playground Bluefruit.
   - Open-Meteo (same call the homepage weather widget makes, at its default
     Allendale, MI location): homepage weather.
   Anything that cannot be read from the browser is shown honestly as "Unavailable". */
(function () {
	"use strict";

	var STATS_URL = "https://nucwol3-ssd.taile72a68.ts.net/website-chat/stats";
	var SENSORS_URL = "https://nucwol3-ssd.taile72a68.ts.net/website-chat/room-sensors";
	var SENSORS_FALLBACK_URL = "/api/room-sensors";
	var WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=42.9723&longitude=-85.9536" +
		"&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=auto";

	var SHORT_NAMES = {
		chatbot: "website chat",
		sms: "texting",
		phone: "the phone AI",
		gpu: "GPU telemetry",
		sensors: "room sensors",
		weather: "homepage weather"
	};

	// kind: up | busy | down | nodata | idle | checking
	var rows = {
		chatbot: { kind: "checking" },
		sms: { kind: "checking" },
		phone: { kind: "checking" },
		training: { kind: "checking" },
		gpu: { kind: "checking" },
		sensors: { kind: "checking" },
		weather: { kind: "checking" }
	};
	var backendStatus = "checking"; // online | busy | offline | unknown
	var settled = { backend: false, sensors: false, weather: false };

	function byId(id) { return document.getElementById(id); }

	function setRow(key, kind, pillLabel, detail) {
		rows[key].kind = kind;
		var pill = byId("pill-" + key);
		if (pill) {
			pill.className = "status-pill status-pill-" +
				(kind === "up" ? "up" : kind === "busy" ? "busy" : kind === "nodata" ? "busy" : kind === "down" ? "down" : kind === "idle" ? "idle" : "unknown");
			pill.innerHTML = "";
			var dot = document.createElement("span");
			dot.className = "status-dot";
			dot.setAttribute("aria-hidden", "true");
			pill.appendChild(dot);
			pill.appendChild(document.createTextNode(pillLabel));
		}
		var rowEl = pill && pill.closest ? pill.closest(".status-row") : null;
		if (rowEl) {
			// Unavailable rows invert the Working row colors (see .status-row-down
			// in status.css). "Training" (busy on the training row itself) and
			// "Not running" (idle) are active/expected states, not failures, so
			// they keep the normal treatment; the training row inverts only when
			// its own state is Unavailable (nodata/down).
			var notWorking = kind === "nodata" || kind === "down" ||
				(kind === "busy" && key !== "training");
			rowEl.classList.toggle("status-row-down", notWorking);
		}
		if (typeof detail === "string") {
			var detailEl = byId("detail-" + key);
			if (detailEl) detailEl.textContent = detail;
		}
		renderBanner();
	}

	function fetchJson(url, timeoutMs) {
		var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
		var timer = controller ? window.setTimeout(function () { controller.abort(); }, timeoutMs || 8000) : null;
		return fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined })
			.then(function (res) { return res.json(); })
			.finally(function () { if (timer) window.clearTimeout(timer); });
	}

	function joinNames(names) {
		if (names.length <= 1) return names.join("");
		return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
	}

	function renderBanner() {
		if (!settled.backend || !settled.sensors || !settled.weather) return;
		var banner = byId("status-banner");
		if (!banner) return;
		var sentences = [];

		if (backendStatus === "busy") {
			sentences.push("Model training in progress \u2014 website chat, texting, and the phone AI are paused.");
		} else if (backendStatus === "offline") {
			sentences.push("Website chat, texting, and the phone AI are unavailable right now \u2014 the AI PC isn\u2019t answering.");
		}

		var downNames = [], nodataNames = [];
		["gpu", "sensors", "weather"].forEach(function (key) {
			if (rows[key].kind === "down") downNames.push(SHORT_NAMES[key]);
			else if (rows[key].kind === "nodata") nodataNames.push(SHORT_NAMES[key]);
		});
		if (backendStatus === "unknown") {
			nodataNames = ["website chat", "texting", "the phone AI", "GPU telemetry"].concat(
				nodataNames.filter(function (n) { return n !== "GPU telemetry"; }));
		}
		if (downNames.length) {
			sentences.push(joinNames(downNames).replace(/^./, function (c) { return sentences.length ? c : c.toUpperCase(); }) +
				(downNames.length === 1 ? " is" : " are") + " down right now.");
		}
		if (nodataNames.length) {
			sentences.push(joinNames(nodataNames).replace(/^./, function (c) { return sentences.length ? c : c.toUpperCase(); }) +
				" couldn\u2019t be checked just now.");
		}

		var anyHealthy = Object.keys(rows).some(function (key) {
			return rows[key].kind === "up" || rows[key].kind === "idle";
		});

		if (!sentences.length) {
			banner.className = "status-banner status-banner-ok";
			banner.textContent = "All essential services are working.";
		} else {
			if (anyHealthy) sentences.push("Everything else is working.");
			banner.className = "status-banner status-banner-warn";
			banner.textContent = sentences.join(" ");
		}
	}

	function checkBackend() {
		return fetchJson(STATS_URL).then(function (data) {
			var status = data && typeof data.status === "string" ? data.status : "offline";
			backendStatus = status;
			var modelName = data && data.model && data.model.name ? data.model.name : "the local model";

			if (status === "online") {
				setRow("chatbot", "up", "Working", "Ask Van Ek is answering \u2014 " + modelName + " is loaded on the homelab PC.");
				setRow("sms", "up", "Working", "Text +1 (912) 915-3851 and the AI answers.");
				setRow("phone", "up", "Working", "Call +1 (912) 915-3851 and the voice AI answers.");
				setRow("training", "idle", "Not running", "No training run is active \u2014 the GPU is serving the AI services.");
			} else if (status === "busy") {
				setRow("chatbot", "busy", "Unavailable", "Paused \u2014 the PC is hard at work training right now. Please check back later!");
				setRow("sms", "busy", "Unavailable", "Paused while training runs \u2014 the AI can\u2019t answer texts until it finishes.");
				setRow("phone", "busy", "Unavailable", "Paused while training runs \u2014 the voice AI can\u2019t answer calls until it finishes.");
				setRow("training", "busy", "Training", "VanEk-100M is training on the PC\u2019s GPU \u2014 chat, texting, and the phone AI are paused until it finishes.");
			} else {
				backendStatus = "offline";
				setRow("chatbot", "busy", "Unavailable", "Can\u2019t reach the AI PC right now.");
				setRow("sms", "busy", "Unavailable", "Can\u2019t reach the AI PC right now.");
				setRow("phone", "busy", "Unavailable", "Can\u2019t reach the AI PC right now.");
				setRow("training", "nodata", "Unavailable", "Couldn\u2019t tell \u2014 the AI PC isn\u2019t answering.");
			}

			var sys = data && data.system ? data.system : null;
			if (sys && typeof sys.gpu_memory_total_mb === "number" && typeof sys.gpu_memory_used_mb === "number") {
				var detail = "VRAM " + (sys.gpu_memory_used_mb / 1024).toFixed(1) + " / " + (sys.gpu_memory_total_mb / 1024).toFixed(1) + " GB";
				if (typeof sys.gpu_temperature_c === "number") detail = "GPU " + Math.round(sys.gpu_temperature_c) + "\u00B0C \u00B7 " + detail;
				if (typeof sys.gpu_percent === "number") detail += " \u00B7 GPU load " + Math.round(sys.gpu_percent) + "%";
				setRow("gpu", "up", "Working", detail + ".");
			} else {
				setRow("gpu", "nodata", "Unavailable", "The PC didn\u2019t send GPU telemetry with the last check.");
			}
		}).catch(function () {
			backendStatus = "unknown";
			setRow("chatbot", "nodata", "Unavailable", "Couldn\u2019t check just now.");
			setRow("sms", "nodata", "Unavailable", "Couldn\u2019t check just now.");
			setRow("phone", "nodata", "Unavailable", "Couldn\u2019t check just now.");
			setRow("training", "nodata", "Unavailable", "Couldn\u2019t check just now.");
			setRow("gpu", "nodata", "Unavailable", "Couldn\u2019t check just now.");
		}).finally(function () {
			settled.backend = true;
			renderBanner();
		});
	}

	function renderSensors(data) {
		if (!data || typeof data.temperature_f !== "number") {
			setRow("sensors", "nodata", "Unavailable", "The sensor board isn\u2019t reporting right now.");
			return;
		}
		var detail = Math.round(data.temperature_f) + "\u00B0F";
		if (typeof data.light_percent === "number") detail += " \u00B7 Light " + Math.round(data.light_percent) + "%";
		if (typeof data.sound_db === "number") detail += " \u00B7 Sound " + Math.round(data.sound_db) + " dB";
		else if (typeof data.sound_level === "number") detail += " \u00B7 Sound " + Math.round(data.sound_level);
		if (data.presence && typeof data.presence === "object") {
			var deskItems = [["a1", "stylus"], ["a2", "Dan\u2019s PC"], ["a5", "keychain USB-C\u2192Lightning adapter"], ["a6", "Windows PC headphone jack"]];
			var inPlace = [], notDetected = [];
			for (var i = 0; i < deskItems.length; i++) {
				var raw = data.touch && data.touch[deskItems[i][0]] && typeof data.touch[deskItems[i][0]].raw === "number" ? " (raw " + data.touch[deskItems[i][0]].raw + ")" : "";
				if (data.presence[deskItems[i][0]] === true) inPlace.push(deskItems[i][1] + raw);
				else if (data.presence[deskItems[i][0]] === false) notDetected.push(deskItems[i][1] + raw);
			}
			if (inPlace.length) detail += " \u00B7 In place: " + inPlace.join(", ");
			if (notDetected.length) detail += " \u00B7 Not detected: " + notDetected.join(", ");
		}
		if (typeof data.age_seconds === "number" && data.age_seconds > 90) {
			detail += " \u00B7 reading " + Math.max(1, Math.round(data.age_seconds / 60)) + " min old";
		}
		setRow("sensors", "up", "Working", detail + " \u2014 the Circuit Playground Bluefruit is reporting.");
	}

	function checkSensors() {
		return fetchJson(SENSORS_URL).then(renderSensors).catch(function () {
			return fetchJson(SENSORS_FALLBACK_URL).then(renderSensors).catch(function () {
				setRow("sensors", "nodata", "Unavailable", "Couldn\u2019t read the sensor feed just now.");
			});
		}).finally(function () {
			settled.sensors = true;
			renderBanner();
		});
	}

	var WEATHER_LABELS = {
		0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
		45: "Fog", 48: "Fog", 51: "Light drizzle", 53: "Drizzle", 55: "Drizzle",
		56: "Freezing drizzle", 57: "Freezing drizzle", 61: "Light rain", 63: "Rain",
		65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain", 71: "Light snow",
		73: "Snow", 75: "Heavy snow", 77: "Snow grains", 80: "Light showers",
		81: "Showers", 82: "Violent showers", 85: "Snow showers", 86: "Snow showers",
		95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail"
	};

	function checkWeather() {
		return fetchJson(WEATHER_URL).then(function (data) {
			if (!data || !data.current || typeof data.current.temperature_2m !== "number") throw new Error("No current weather");
			var label = WEATHER_LABELS[data.current.weather_code] || "Conditions reported";
			setRow("weather", "up", "Working",
				Math.round(data.current.temperature_2m) + "\u00B0F \u00B7 " + label + " in Allendale, MI \u2014 Open-Meteo is answering, so the homepage forecast is live.");
		}).catch(function () {
			setRow("weather", "nodata", "Unavailable", "Open-Meteo didn\u2019t answer just now.");
		}).finally(function () {
			settled.weather = true;
			renderBanner();
		});
	}

	function refresh() {
		Promise.all([checkBackend(), checkSensors(), checkWeather()]).then(function () {
			var el = byId("status-checked-time");
			if (el) el.textContent = new Date().toLocaleTimeString();
		});
	}

	refresh();
	window.setInterval(refresh, 60000);
}());
