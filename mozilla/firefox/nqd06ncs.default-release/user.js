// Firefox user.js — reorganized for privacy, compatibility, and efficiency
// -----------------------------------------------------------------------------
// This is a revised copy of your reorganized configuration.
// The following choices were changed to match your clarified priorities:
//   * Resist Fingerprinting (RFP) is disabled; Fingerprinting Protection (FPP) stays on.
//   * Remote download-reputation checks are enabled at the preference level.
//     Mozilla documents the final online executable-reputation lookup as Windows-only;
//     this does not mean every download from Fedora is sent to Google.
// All other active preference values from your supplied configuration are retained.
// [REVIEW] marks an override worth reconsidering, not a silent deletion.
// A user.js is reapplied at Firefox startup. Removing a line later does not necessarily
// reset its old value already stored in prefs.js; reset such values in about:config.
// Back up your existing user.js before using this file.
// -----------------------------------------------------------------------------

// ============================================================================
// 01. INTERFACE, STARTUP, TABS, SIDEBAR
// Choose these for how Firefox itself behaves; they do not materially harden sites.
// ============================================================================

// Hide the about:config warning banner. Cosmetic only; no privacy/security gain.
user_pref("browser.aboutConfig.showWarning", false);

// Keep the window open when its last tab is closed.
user_pref("browser.tabs.closeWindowWithLastTab", false);

// Disable trackpad swipe-left/right for back/forward navigation.
user_pref("browser.gesture.swipe.left", "");
user_pref("browser.gesture.swipe.right", "");

// Startup page: 0=blank, 1=home page, 2=last visited page, 3=restore previous session.
user_pref("browser.startup.page", 1);
// Home/new-window page. The internal blank-tab URL is Firefox's blank page.
//user_pref("browser.startup.homepage", "chrome://browser/content/blanktab.html");
// false=blank new tab; true=Firefox Home/Activity Stream.
//user_pref("browser.newtabpage.enabled", false);

// Vertical tabs/sidebar UI (UI-only preferences; names can change across releases).
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("sidebar.main.tools", "opentabs");
user_pref("sidebar.animation.expand-on-hover.delay-duration-ms",0);
user_pref("sidebar.animation.expand-on-hover.duration-ms",250);

// Route links opened in new windows to a new tab, and apply this to all open-window methods.
user_pref("browser.link.open_newwindow", 3); // 3=new tab; default in this config's source
user_pref("browser.link.open_newwindow.restriction", 0);

// Disable Firefox captive-portal detection and network connectivity probes.
// [REVIEW] Can interfere with automatic detection of hotel/public Wi-Fi sign-in pages.
user_pref("captivedetect.canonicalURL", "");
user_pref("network.captive-portal-service.enabled", false);
user_pref("network.connectivity-service.enabled", false);

// Disable the browser welcome/onboarding notice tied to Firefox milestone changes.
user_pref("browser.startup.homepage_override.mstone", "ignore");

// ============================================================================
// 02. GRAPHICS, GPU, VIDEO AND MEDIA
// Prefer Firefox's tested defaults unless a specific playback/rendering problem
// justifies an override. Forcing graphics paths can cause glitches or crashes.
// ============================================================================

// [REVIEW] These are mostly default-on, platform-dependent, experimental, or
// redundant on modern Firefox. Forcing them is not a guaranteed performance gain.
user_pref("gfx.webrender.compositor", true);
user_pref("gfx.webrender.all", true);
user_pref("gfx.webrender.layer-compositor", true);
user_pref("gfx.webrender.program-binary-disk", true);
user_pref("gfx.webrender.precache-shaders", true);
// [REVIEW] Forced GPU layers can bypass Firefox's normal blocklist/fallback decisions.
//user_pref("layers.acceleration.force-enabled", true);
// Optional, currently inactive references:
// user_pref("layers.gpu-process.enabled", true);
// user_pref("layers.gpu-process.force-enabled", true);

// WebGPU is intentionally not enabled by this file. Enabling it can increase the
// exposed API surface and fingerprinting entropy; current support is version/platform-dependent.
// user_pref("dom.webgpu.enabled", true);

// Hardware video decoding. The force-enabled and Vulkan variants are not enabled.
user_pref("media.hardware-video-decoding.enabled", true);
// user_pref("media.hardware-video-decoding.force-enabled", true);
user_pref("media.hardware-video-decoding-vulkan.enabled", true);

// Disable AV1 decoding. This may reduce CPU use on some machines but can increase
// bandwidth or make some video streams fall back to another codec; not a privacy control.
user_pref("media.av1.enabled", false);

// Disable picture-in-picture video controls.
user_pref("media.videocontrols.picture-in-picture.enabled", false);
user_pref("media.videocontrols.picture-in-picture.video-toggle.enabled", false);

// Autoplay: 0=allow, 1=block audible autoplay, 5=block all autoplay.
user_pref("media.autoplay.default", 1);
user_pref("media.autoplay.blocking_policy", 1);

// Disable DRM-protected media (EME). This can prevent playback on some streaming services.
user_pref("media.eme.enabled", false);
// user_pref("browser.eme.ui.enabled", false);

// Disable automatic updates of the bundled OpenH264 plugin.
// [REVIEW] Can leave the plugin outdated; usually safer to retain the default update behaviour.
user_pref("media.gmp-gmpopenh264.autoupdate", false);

// Optional media plugins setting; not enabled here.
// user_pref("media.gmp-provider.enabled", false);

// ============================================================================
// 03. LOCATION, PERMISSIONS AND WEB APIS
// Distinguish disabling an API from setting its permission to "ask" or "block".
// ============================================================================

// Disable the OS geolocation provider and Firefox's web geolocation API.
user_pref("geo.provider.use_geoclue", false); // Linux
user_pref("geo.enabled", false);
// Permission values: 0=ask (default), 1=allow, 2=block.
// [NOTE] This remains 0, but geo.enabled=false disables the API at a broader level.
user_pref("permissions.default.geo", 0);

// These 0 values mean ASK, not DENY. The notification API is separately disabled below.
user_pref("permissions.default.camera", 0);
user_pref("permissions.default.microphone", 0);
user_pref("permissions.default.desktop-notification", 2);
user_pref("permissions.default.xr", 0); // XR/virtual reality; 0=ask, 1=allow, 2=block

// Block websites from overriding Firefox keyboard shortcuts.
user_pref("permissions.default.shortcuts", 2);

// Prevent scripts from moving/resizing browser windows.
user_pref("dom.disable_window_move_resize", true);

// Disable web notifications, push notifications and Service Workers.
// [REVIEW] These break web push, offline web apps/PWAs, and some sites' background functions.
user_pref("dom.webnotifications.enabled", false);
user_pref("dom.push.enabled", false);
user_pref("dom.serviceWorkers.enabled", false);

// Disable WebRTC completely.
// [REVIEW] This is stronger than limiting IP candidates: browser voice/video calls and
// some conferencing apps will not work. The ICE preferences below are moot while disabled.
user_pref("media.peerconnection.enabled", false);
user_pref("media.peerconnection.ice.proxy_only_if_behind_proxy", true);
user_pref("media.peerconnection.ice.default_address_only", true);
// More restrictive optional ICE setting, not active:
// user_pref("media.peerconnection.ice.no_host", true);

// Disable the privacy-preserving attribution API's reporting.
user_pref("dom.private-attribution.submission.enabled", false);

// Disable DLP/content-analysis integration.
// Usually most relevant to managed/enterprise environments; limited benefit on a personal desktop.
user_pref("browser.contentanalysis.enabled", false);
user_pref("browser.contentanalysis.default_result", 0);

// Disable CSP reporting only. This does not disable Content Security Policy enforcement.
user_pref("security.csp.reporting.enabled", false);

// ============================================================================
// 04. SEARCH, ADDRESS BAR, HISTORY SUGGESTIONS AND FORM MEMORY
// Use these if you want a quiet address bar with no suggestions/history disclosure.
// Consequence: less convenient navigation; these are mainly UX/privacy choices.
// ============================================================================

// Disable Firefox Suggest/contextual recommendation engine and sponsored suggestions.
user_pref("browser.urlbar.merino.enabled", false);
user_pref("browser.urlbar.quicksuggest.enabled", false);
user_pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
user_pref("browser.urlbar.suggest.quicksuggest.fakespot", false);
user_pref("browser.urlbar.suggest.quicksuggest.topsites", false);
user_pref("browser.urlbar.suggest.trending", false);
user_pref("browser.urlbar.trending.featureGate", false);

// Disable live search suggestions, search history/form memory, and tab-to-search.
user_pref("browser.search.suggest.enabled", false);
user_pref("browser.urlbar.suggest.searches", false);
user_pref("browser.formfill.enable", false);
user_pref("browser.urlbar.suggest.engines", false);
user_pref("browser.urlbar.suggest.addons", false);

// Disable address-bar suggestions from history, bookmarks, open pages, top sites and autofill.
user_pref("browser.urlbar.suggest.history", false);
user_pref("browser.urlbar.suggest.bookmark", false);
user_pref("browser.urlbar.suggest.openpage", false);
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("browser.urlbar.autoFill", false);
// Optional: also suppress the whole rich-results dropdown (not active).
// user_pref("browser.urlbar.maxRichResults", 0);

// Disable URL-bar suggestions/widgets from individual feature providers.
// Many are version-gated feature flags and may become no-ops when Firefox changes them.
user_pref("browser.urlbar.addons.featureGate", false);
user_pref("browser.urlbar.amp.featureGate", false);
user_pref("browser.urlbar.importantDates.featureGate", false);
user_pref("browser.urlbar.market.featureGate", false);
user_pref("browser.urlbar.mdn.featureGate", false);
user_pref("browser.urlbar.weather.featureGate", false);
user_pref("browser.urlbar.wikipedia.featureGate", false);
user_pref("browser.urlbar.yelp.featureGate", false);
user_pref("browser.urlbar.yelpRealtime.featureGate", false);
user_pref("browser.urlbar.clipboard.featureGate", false);
user_pref("browser.urlbar.recentsearches.featureGate", false);
user_pref("browser.urlbar.fakespot.featureGate", false); // [REVIEW] Removed/reset by arkenfox v144; may be inactive
user_pref("browser.urlbar.pocket.featureGate", false); // [REVIEW] Deprecated/reset by arkenfox v140+; may be inactive
user_pref("browser.urlbar.showSearchTerms.enabled", false);

// Separate private-window default search engine and display its UI control.
user_pref("browser.search.separatePrivateDefault", true);
user_pref("browser.search.separatePrivateDefault.ui.enabled", true);

// Disable automatic search-engine list updates.
// [REVIEW] This may leave engine definitions stale; it is not needed for most privacy goals.
user_pref("browser.search.update", false);
// Disable search-results-page telemetry categorization.
user_pref("browser.search.serpEventTelemetryCategorization.enabled", false);
user_pref("browser.search.serpEventTelemetryCategorization.regionEnabled", false);

// Do not colour visited links differently. Mostly a usability/accessibility cost and weak privacy gain.
user_pref("layout.css.visited_links_enabled", false);

// ============================================================================
// 05. FIREFOX HOME, ADS, RECOMMENDATIONS, AI AND PROMOTIONAL UI
// These mostly suppress Mozilla-supplied recommendations/promos.
// ============================================================================

// Firefox Home sponsored content. Much of this is redundant while New Tab is disabled.
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
user_pref("browser.newtabpage.activity-stream.default.sites", "");
user_pref("browser.newtabpage.activity-stream.system.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.feeds.aboutpreferences", false);
user_pref("browser.newtabpage.activity-stream.feeds.adsfeed", false);
user_pref("browser.newtabpage.activity-stream.feeds.discoverystreamfeed", false);
user_pref("browser.newtabpage.activity-stream.feeds.places", false);
user_pref("browser.newtabpage.activity-stream.feeds.recommendationprovider", false);
user_pref("browser.newtabpage.activity-stream.feeds.system.topsites", false);
user_pref("browser.newtabpage.activity-stream.feeds.system.topstories", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
user_pref("browser.newtabpage.activity-stream.unifiedAds.adsFeed.enabled", false);
user_pref("browser.newtabpage.activity-stream.unifiedAds.adsFeed.spocs.enabled", false);
user_pref("browser.newtabpage.activity-stream.unifiedAds.adsFeed.tiles.enabled", false);
user_pref("browser.newtabpage.activity-stream.unifiedAds.endpoint", "");
user_pref("browser.newtabpage.activity-stream.unifiedAds.spocs.enabled", false);
user_pref("browser.newtabpage.activity-stream.unifiedAds.tiles.enabled", false);
user_pref("browser.newtabpage.activity-stream.trendingSearch.blockedAds", "");
user_pref("browser.newtabpage.activity-stream.trendingSearch.enabled", false);
user_pref("browser.newtabpage.activity-stream.trendingSearch.variant", "");

// Disable Firefox Home telemetry and individual telemetry/event collection hooks.
// [NOTE] Mostly redundant if the Activity Stream/new-tab page is never loaded.
user_pref("browser.newtabpage.activity-stream.feeds.telemetry", false);
user_pref("browser.newtabpage.activity-stream.telemetry", false);
user_pref("browser.newtabpage.activity-stream.telemetry.structuredIngestion.endpoint", 0);
user_pref("browser.newtabpage.activity-stream.telemetry.ut.event", false);
user_pref("browser.newtabpage.activity-stream.telemetry.ut.events", false);

// Disable recommendations in Add-ons Manager and personalized add-on recommendations.
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.discovery.enabled", false);
user_pref("extensions.getAddons.cache.enabled", false);

// Disable built-in Mozilla promos in the protections report, Private Browsing, and UI.
user_pref("browser.contentblocking.report.hide_vpn_banner", true);
user_pref("browser.contentblocking.report.lockwise.enabled", false);
user_pref("browser.contentblocking.report.mobile-android.url", "");
user_pref("browser.contentblocking.report.mobile-ios.url", "");
user_pref("browser.contentblocking.report.monitor.enabled", false);
user_pref("browser.contentblocking.report.proxy.enabled", false);
user_pref("browser.contentblocking.report.proxy_extension.url", "");
user_pref("browser.contentblocking.report.show_mobile_app", false);
user_pref("browser.contentblocking.report.vpn-android.url", "");
user_pref("browser.contentblocking.report.vpn-ios.url", "");
user_pref("browser.contentblocking.report.vpn-promo.url", "");
user_pref("browser.contentblocking.report.vpn.url", "");
user_pref("browser.privatebrowsing.vpnpromourl", "");
user_pref("browser.promo.cookiebanners.enabled", false);
user_pref("browser.promo.focus.enabled", false);
user_pref("browser.promo.pin.enabled", false);
user_pref("browser.vpn_promo.enabled", false);
user_pref("browser.protections_panel.infoMessage.seen", true);
user_pref("cookiebanners.ui.desktop.showCallout", false);

// Disable built-in AI/recommendation features and smart UI helpers.
// These newer feature flags can change or become inactive between Firefox versions.
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.page", false);
user_pref("browser.ml.enable", false);
user_pref("browser.ml.linkPreview.enabled", false);
user_pref("browser.dataFeatureRecommendations.enabled", false);
user_pref("browser.places.interactions.enabled", false);
user_pref("browser.tabs.groups.smart.userEnabled", false);
user_pref("browser.shopping.experience2023.enabled", false); // [REVIEW] Deprecated in arkenfox v144; may be inactive
user_pref("toolkit.contentRelevancy.enabled", false);
user_pref("signon.firefoxRelay.feature", "disabled");
user_pref("browser.ipProtection.enabled", false);
user_pref("browser.ipProtection.guardian.endpoint", "");
user_pref("browser.ipProtection.variant", "");
user_pref("browser.send_to_device_locales", "");

// Disable built-in Pocket integration.
user_pref("extensions.pocket.enabled", false);

// ============================================================================
// 06. REDUCE AUTOMATIC / SPECULATIVE NETWORK ACTIVITY
// This limits some connections made before an explicit navigation. It does not
// prevent normal page requests, tracking requests after a page is opened, or IP tracking.
// ============================================================================

user_pref("network.prefetch-next", false); // Disable link prefetching
user_pref("network.dns.disablePrefetch", true); // Disable DNS prefetching
user_pref("network.dns.disablePrefetchFromHTTPS", true); // Also disable HTTPS-origin DNS prefetching
user_pref("network.http.speculative-parallel-limit", 0); // Disable speculative connections
user_pref("browser.places.speculativeConnect.enabled", false); // Bookmarks/history speculation
user_pref("browser.urlbar.speculativeConnect.enabled", false); // Address-bar speculation
// Already false by default in the supplied config; keep this only as an optional reference:
// user_pref("browser.send_pings", false); // Disable hyperlink auditing/ping requests

// ============================================================================
// 07. DNS, DoH, PROXY AND LINUX NETWORK INTEGRATION
// Important: SOCKS remote DNS only matters when a SOCKS proxy is configured.
// It does not itself configure a proxy or guarantee that all traffic uses one.
// ============================================================================

user_pref("network.proxy.socks_remote_dns", true);

// Firefox DoH is intentionally disabled: mode 5 means “off by user choice.”
// Firefox therefore uses the system resolver for normal lookups; this fits a setup where
// DNS-over-TLS is configured in the OS/router. Values: 0=default/native DNS; 2=DoH first
// with native-DNS fallback; 3=DoH-only; 5=DoH disabled. Other values are legacy/internal.
user_pref("network.trr.mode", 5);
// user_pref("network.trr.uri", "https://example.dns");
// user_pref("network.trr.custom_uri", "https://example.dns");
// user_pref("network.trr.bootstrapAddr", "10.0.0.1"); // Hidden pref; only for a deliberate custom setup

// Disable UNC file paths (mostly relevant to Windows-style paths).
user_pref("network.file.disable_unc_paths", true);
// Disable GIO supported protocols. Linux-specific hidden pref.
// [REVIEW] This is documented as an empty-string default in arkenfox v144, so it is likely
// redundant on that baseline; it does not, by itself, prove that proxy routing is leak-free.
user_pref("network.gio.supported-protocols", "");
// These bypass/failover restrictions are optional and remain inactive in your configuration.
// user_pref("network.proxy.failover_direct", false);
// user_pref("network.proxy.allow_bypass", false);

// Disable telemetry for DoH connectivity-confirmation checks.
user_pref("network.trr.confirmation_telemetry_enabled", false);

// ============================================================================
// 08. HTTP REFERRERS, TRACKING PARAMETERS AND STATE PARTITIONING
// A referrer can reveal the previous page's URL/origin to the destination.
// ============================================================================

// 0=never send referrer; 1=only for links; 2=normal sending (current value).
user_pref("network.http.sendRefererHeader", 2);
// Cross-origin trim policy: 0=full URI; 1=scheme+host+port+path; 2=scheme+host+port only.
user_pref("network.http.referer.XOriginTrimmingPolicy", 2);
user_pref("network.http.referer.spoofSource", false); // Do not falsely spoof the source
user_pref("network.http.referer.disallowCrossSiteRelaxingDefault", true);
user_pref("network.http.referer.disallowCrossSiteRelaxingDefault.top_navigation", true);
// Optional stricter/default-policy alternatives; inactive in the supplied config.
// user_pref("network.http.referer.XOriginPolicy", 2);
// user_pref("network.http.referer.trimmingPolicy", 0);
// 0=no referrer, 1=same-origin, 2=strict-origin-when-cross-origin, 3=no-referrer-when-downgrade.
// These defaults can be overridden by a site's own Referrer-Policy header.
// user_pref("network.http.referer.defaultPolicy", 2);
// user_pref("network.http.referer.defaultPolicy.pbmode", 2);

user_pref("privacy.query_stripping.enabled", true); // Strip known tracking query parameters where supported
user_pref("privacy.bounceTrackingProtection.mode", 1);
user_pref("privacy.partition.network_state.ocsp_cache", true);
user_pref("privacy.antitracking.isolateContentScriptResources", true);

// Containers isolate cookies/site state between container identities.
user_pref("privacy.userContext.enabled", true);
user_pref("privacy.userContext.ui.enabled", true);
// Optional container-tab UI and external-link behaviour; inactive.
// user_pref("privacy.userContext.newTabContainerOnLeftClick.enabled", true);
// user_pref("browser.link.force_default_user_context_id_for_external_opens", true);

// [REVIEW] Keep First-Party Isolation disabled. Enabling it can conflict with Firefox's
// modern network partitioning / Total Cookie Protection mechanisms.
user_pref("privacy.firstparty.isolate", false);

// ============================================================================
// 09. TRACKING PROTECTION AND COOKIES
// This section is about cross-site tracking/state. It is not the same as RFP or DoH.
// ============================================================================

// ETP category values are typically "standard", "strict" and "custom". "custom" means
// Custom, NOT Strict. The switches below determine much of the behaviour; this category alone
// does not enable Strict mode.
user_pref("browser.contentblocking.category", "strict");
user_pref("privacy.trackingprotection.enabled", true);
user_pref("privacy.trackingprotection.socialtracking.enabled", true);
user_pref("privacy.trackingprotection.cryptomining.enabled", true);
user_pref("privacy.trackingprotection.fingerprinting.enabled", true);

// Allow-list controls: false disables these exception/compatibility allow lists and may
// increase breakage. These were true by default in arkenfox v144; decide intentionally.
user_pref("privacy.trackingprotection.allow_list.baseline.enabled", true);
user_pref("privacy.trackingprotection.allow_list.convenience.enabled", false);

// [REVIEW] Cookie behaviour numeric values (Firefox desktop):
// 0=allow all cookies; 1=reject all cross-site cookies; 2=block all cookies;
// 3=block cookies from unvisited sites (legacy behaviour); 4=block cross-site tracking cookies;
// 5=block cross-site tracking cookies AND isolate other cross-site cookies (Total Cookie Protection).
// Current value 1 is stricter in blanket blocking but is not the modern partitioning mode 5.
user_pref("network.cookie.cookieBehavior", 5);
user_pref("network.cookie.cookieBehavior.optInPartitioning", true);

// ============================================================================
// 10. FINGERPRINTING PROTECTION: FPP VS RFP
// Choose a strategy deliberately. Firefox's FPP is a narrower, more compatible approach;
// RFP is broader and can override FPP, normalize/alter browser-visible characteristics,
// force UTC-like timezone behaviour, return a light prefers-color-scheme, reduce API access,
// and make some pages behave differently. It is not a menu of independent toggles.
// ============================================================================

// FPP (fingerprintingProtection) — enabled in regular and Private Browsing windows: enabled outside private browsing and in PB mode.
user_pref("privacy.fingerprintingProtection", true);
user_pref("privacy.fingerprintingProtection.pbmode", true);
user_pref("dom.battery.enabled", false); // Disable Battery Status API exposure
// Optional FPP overrides, not active:
// user_pref("privacy.fingerprintingProtection.overrides", "");
// user_pref("privacy.fingerprintingProtection.granularOverrides", "");
// user_pref("privacy.fingerprintingProtection.remoteOverrides.enabled", false);

// RFP is intentionally disabled for normal browsing and Private Browsing: FPP remains on
// without RFP
user_pref("privacy.resistFingerprinting", false);
user_pref("privacy.resistFingerprinting.pbmode", false);

// RFP window sizing overrides; only meaningful alongside RFP.
user_pref("privacy.window.maxInnerWidth", 1600);
user_pref("privacy.window.maxInnerHeight", 900);
user_pref("privacy.resistFingerprinting.block_mozAddonManager", false);
// [REVIEW] false disables letterboxing, which otherwise pads/resizes content viewport to
// reduce disclosure of exact window dimensions. Enabling it may create visible blank margins.
user_pref("privacy.resistFingerprinting.letterboxing", false);
// user_pref("privacy.resistFingerprinting.letterboxing.dimensions", "");
// Optional exception to RFP for selected domains; not active.
// user_pref("privacy.resistFingerprinting.exemptedDomains", "*.example.invalid");
// privacy.spoof_english: 0=prompt/default handling; 1=do not spoof English; 2=spoof English.
// Value 1 does NOT force English, so it is not the RFP locale-spoofing switch.
user_pref("privacy.spoof_english", 1);
// user_pref("privacy.resistFingerprinting.skipEarlyBlankFirstPaint", true);
// user_pref("browser.display.document_color_use", 1);
user_pref("widget.non-native-theme.use-theme-accent", false);
// Optional WebGL shutdown (not enabled): can break maps, 3D sites and graphics features.
// user_pref("webgl.disabled", true);

// Optional broader hardening reference: does not make RFP equivalent to Tor Browser.
// Do not connect to Tor through ordinary Firefox expecting Tor Browser's protections.

// ============================================================================
// 11. HTTPS, TLS, CERTIFICATE VALIDATION AND MIXED CONTENT
// These are transport/security controls, separate from tracking and fingerprinting.
// ============================================================================

user_pref("security.ssl.require_safe_negotiation", true);
user_pref("security.tls.enable_0rtt_data", false); // Disable TLS 1.3 early data/replay exposure
user_pref("security.cert_pinning.enforcement_level", 2); // 0=off, 1=allow user MITM, 2=strict
user_pref("security.remote_settings.crlite_filters.enabled", true);
user_pref("security.pki.crlite_mode", 2);

// HTTPS-Only mode in regular and private windows.
user_pref("dom.security.https_only_mode", true);
user_pref("dom.security.https_only_mode_pbm", true);
// user_pref("dom.security.https_only_mode.upgrade_local", true);
user_pref("dom.security.https_only_mode_send_http_background_request", false);
user_pref("security.ssl.treat_unsafe_negotiation_as_broken", true);
user_pref("browser.xul.error_pages.expert_bad_cert", true);

// Legacy/optional references; not active.
// user_pref("security.mixed_content.block_display_content", true);
// user_pref("security.tls.version.enable-deprecated", false); // Already set below in baseline section
// user_pref("security.tls.version.min", 3); // default minimum TLS version in modern Firefox
// user_pref("security.tls.version.max", 4);
// user_pref("security.ssl3.ecdhe_ecdsa_aes_128_sha", false);
// user_pref("security.ssl3.ecdhe_ecdsa_aes_256_sha", false);
// user_pref("security.ssl3.ecdhe_rsa_aes_128_sha", false);
// user_pref("security.ssl3.ecdhe_rsa_aes_256_sha", false);
// user_pref("security.ssl3.rsa_aes_128_gcm_sha256", false);
// user_pref("security.ssl3.rsa_aes_256_gcm_sha384", false);
// user_pref("security.ssl3.rsa_aes_128_sha", false);
// user_pref("security.ssl3.rsa_aes_256_sha", false);
// user_pref("security.ssl.disable_session_identifiers", true);
// user_pref("security.nocertdb", true);

// ============================================================================
// 12. SAFE BROWSING / MALICIOUS DOWNLOAD PROTECTION
// You have disabled remote download checks, not all phishing/malware protection.
// ============================================================================

// These master Safe Browsing protections remain at Firefox defaults (inactive references below).
// user_pref("browser.safebrowsing.malware.enabled", false);
// user_pref("browser.safebrowsing.phishing.enabled", false);
// user_pref("browser.safebrowsing.downloads.enabled", false);
// user_pref("browser.safebrowsing.downloads.remote.url", "");
// user_pref("browser.safebrowsing.downloads.remote.block_potentially_unwanted", false);
// user_pref("browser.safebrowsing.downloads.remote.block_uncommon", false);
// user_pref("browser.safebrowsing.allowOverride", false);

// [REVIEW] Disables remote Safe Browsing download checks. On Linux this may have little or no
// effect for some file types; Mozilla currently documents the online executable check primarily
// for Windows. This does not disable all Firefox phishing-site/malware protections.
//user_pref("browser.safebrowsing.downloads.remote.enabled", true); // Remote reputation lookup is documented as Windows-only; not every download is sent

// ============================================================================
// 13. PASSWORDS, PASSKEYS, FORM AUTOFILL AND AUTHENTICATION
// This is useful if you use a separate password manager; otherwise it removes convenience.
// ============================================================================

user_pref("signon.autofillForms", false);
user_pref("signon.formlessCapture.enabled", false);
user_pref("signon.rememberSignons", false);
user_pref("extensions.formautofill.addresses.enabled", false);
user_pref("extensions.formautofill.creditCards.enabled", false);

// Control dialogs caused by subresource HTTP authentication; value 1 is deliberately restrictive.
user_pref("network.auth.subresource-http-auth-allow", 1);
// Automatic Microsoft/Entra single sign-on references (already false by default; inactive).
// user_pref("network.http.windows-sso.enabled", false);
// user_pref("network.http.microsoft-entra-sso.enabled", false);
user_pref("security.webauthn.always_allow_direct_attestation", false);

// ============================================================================
// 14. DISK CACHE, MEDIA CACHE, SESSION RESTORE AND SHUTDOWN CLEANUP
// This group controls persistence. Do not infer behaviour from the section title alone.
// ============================================================================

// Keep the normal disk cache enabled. This usually helps repeat loads and avoids redownloading
// unchanged resources; setting it false is not a general performance or power optimisation.
user_pref("browser.cache.disk.enable", true);
// Force private-browsing media cache to memory; cache limit is in KiB on relevant builds (65536≈64 MiB).
user_pref("browser.privatebrowsing.forceMediaMemoryCache", true);
user_pref("media.memory_cache_max_size", 65536);
// Limit sensitive data saved in session-restore data. Value 2 is the strictest level in this pref.
user_pref("browser.sessionstore.privacy_level", 2);
// Do not resume a crashed session.
user_pref("browser.sessionstore.resume_from_crash", false);
// Disable browsing history storage entirely (not just its suggestions); reduces history convenience.
user_pref("places.history.enabled", false);
// OS-specific; mostly irrelevant on Linux.
user_pref("toolkit.winRegisterApplicationRestart", false);
user_pref("browser.shell.shortcutFavicons", false);

// Enable shutdown sanitizing, then select which categories are actually cleared.
user_pref("privacy.sanitize.sanitizeOnShutdown", true);
user_pref("privacy.clearOnShutdown_v2.cache", false);
user_pref("privacy.clearOnShutdown_v2.siteSettings", false);
user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", false);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.clearOnShutdown.openWindows", true);
user_pref("privacy.clearOnShutdown_v2.downloads", true);
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", true);
user_pref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", true);

// Default selections for manual "Clear Data" (not automatic shutdown cleanup).
user_pref("privacy.clearSiteData.cache", true);
user_pref("privacy.clearSiteData.cookiesAndStorage", false);
user_pref("privacy.clearSiteData.historyFormDataAndDownloads", false);
user_pref("privacy.clearSiteData.browsingHistoryAndDownloads", false);
user_pref("privacy.clearSiteData.formdata", true);
// user_pref("privacy.clearSiteData.siteSettings", false);

// Default selections for manual "Clear History" / Ctrl+Shift+Del.
user_pref("privacy.clearHistory.cache", true);
user_pref("privacy.clearHistory.cookiesAndStorage", false);
user_pref("privacy.clearHistory.historyFormDataAndDownloads", false);
user_pref("privacy.clearHistory.browsingHistoryAndDownloads", false);
user_pref("privacy.clearHistory.formdata", true);
// user_pref("privacy.clearHistory.siteSettings", false);
// Time span: 0=everything, 1=last hour, 2=last two hours, 3=last four hours, 4=today.
// Values 5 (last 5 minutes) and 6 (last 24 hours) are not supported in the normal dropdown.
user_pref("privacy.sanitize.timeSpan", 0);

// This optional setting is not active. Memory-only cache can increase memory pressure/reloads.
// user_pref("browser.cache.memory.enable", false);
// user_pref("browser.cache.memory.capacity", 0);
// user_pref("browser.privatebrowsing.autostart", true);

// ============================================================================
// 15. DOWNLOAD HANDLING, TEMP FILES AND RECENT DOCUMENTS
// Ask-before-download improves control; the temporary-file preferences have narrower scope.
// ============================================================================

user_pref("browser.download.start_downloads_in_tmp_dir", true);
user_pref("browser.helperApps.deleteTempFileOnExit", true);
user_pref("browser.download.useDownloadDir", false); // false=ask where to save; true=use default folder
user_pref("browser.download.alwaysOpenPanel", false);
user_pref("browser.download.manager.addToRecentDocs", false);
user_pref("browser.download.always_ask_before_handling_new_types", true);
// Optional/inactive download controls:
// user_pref("browser.download.forbid_open_with", true);
// user_pref("browser.download.folderList", 2); // 0=desktop, 1=downloads, 2=custom

// ============================================================================
// 16. EXTENSION INSTALLATION AND EXTENSION-SPECIFIC SERVICES
// ============================================================================

// [REVIEW] Hidden bitmask limiting extension installation scopes; 5 is a restricted combination,
// whereas 15 represents all four scope bits in the conventional mapping. Check your package's
// extension installation needs before changing this.
user_pref("extensions.enabledScopes", 5);
// user_pref("extensions.autoDisableScopes", 15);
user_pref("extensions.postDownloadThirdPartyPrompt", false);
// user_pref("extensions.webextensions.restrictedDomains", "");

// Disable the extension abuse-reporting UI/endpoint.
user_pref("extensions.abuseReport.enabled", false);
user_pref("extensions.addonAbuseReport.url", "");

// ============================================================================
// 17. TELEMETRY, STUDIES, CRASH REPORTS, FEATURE DELIVERY AND UPDATES
// These reduce Mozilla-side reporting/experimentation. They are not ad/tracker blocking
// for arbitrary websites, and some preferences may be obsolete or ignored by current Firefox.
// ============================================================================

user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.server", "data:,");
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.shutdownPingSender.enabled", false);
user_pref("toolkit.telemetry.updatePing.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("toolkit.telemetry.coverage.opt-out", true);
user_pref("toolkit.coverage.opt-out", true);
user_pref("toolkit.coverage.endpoint.base", "");
user_pref("toolkit.telemetry.cachedClientID", "");
user_pref("toolkit.telemetry.cachedProfileGroupID", "");
user_pref("browser.ping-centre.telemetry", false); // [REVIEW] Deprecated in older Firefox releases; likely no-op on newer builds
user_pref("network.traffic_analyzer.enabled", false);
user_pref("security.certerrors.recordEventTelemetry", false);
user_pref("dom.security.unexpected_system_load_telemetry_enabled", false);

// Disable Studies/Shield/Nordmandy feature experiments.
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("app.normandy.enabled", false);
user_pref("app.normandy.api_url", "");

// [REVIEW] App auto-updates disabled. Do not keep this unless you reliably update Firefox
// through Fedora/system packages or another trusted update channel.
user_pref("app.update.auto", false);
// Disable extension/add-on abuse-recommendation caching and personalized data features.
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// Crash reporting: do not submit crash reports or backlogged reports.
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);
user_pref("browser.crashReports.unsubmittedCheck.autoSubmit2", false);
// user_pref("browser.crashReports.unsubmittedCheck.enabled", false);

// ============================================================================
// 18. OTHER PRIVACY / COMPATIBILITY / OPTIONAL HARDENING
// This section keeps the less central flags visible without treating every toggle as useful.
// ============================================================================

user_pref("browser.uitour.enabled", false);
user_pref("browser.uitour.url", "");
user_pref("devtools.debugger.remote-enabled", false); // Already false by default on normal Firefox
user_pref("permissions.manager.defaultsUrl", "");
user_pref("network.IDN_show_punycode", true); // Show IDNs as Punycode to reduce homograph spoofing
user_pref("pdfjs.disabled", false); // Keep built-in PDF.js enabled
user_pref("pdfjs.enableScripting", false); // Disable JavaScript inside PDF.js documents
user_pref("browser.tabs.searchclipboardfor.middleclick", false);
user_pref("browser.shell.checkDefaultBrowser", false);

// DLP/content analysis was grouped under Web APIs above.

// Optional features/extensions not enabled:
// user_pref("full-screen-api.enabled", false);
// user_pref("dom.event.contextmenu.enabled", false);
// user_pref("dom.event.clipboardevents.enabled", false);
// user_pref("gfx.downloadable_fonts.enabled", false);
// user_pref("gfx.downloadable_fonts.fallback_delay", -1);
// user_pref("extensions.systemAddon.update.enabled", false);
// user_pref("extensions.systemAddon.update.url", "");
// user_pref("privacy.donottrackheader.enabled", true); // DNT is not a reliable blocking mechanism
// user_pref("privacy.globalprivacycontrol.enabled", true); // Optional Global Privacy Control signal

// Aggressive hardening examples — not active. Usually not recommended for general browsing:
// They can cause compatibility/performance problems, are often fingerprintable, and generally
// provide less benefit than keeping Firefox updated and using its maintained protections.
// user_pref("mathml.disabled", true);
// user_pref("svg.disabled", true);
// user_pref("gfx.font_rendering.graphite.enabled", false);
// user_pref("javascript.options.asmjs", false);
// user_pref("javascript.options.ion", false);
// user_pref("javascript.options.baselinejit", false);
// user_pref("javascript.options.jit_trustedprincipals", true);
// user_pref("javascript.options.wasm", false);
// user_pref("gfx.font_rendering.opentype_svg.enabled", false);
// user_pref("network.dns.disableIPv6", true); // Can break connectivity; not a generic VPN fix
// user_pref("browser.pagethumbnails.capturing_disabled", true);
// user_pref("alerts.useSystemBackend.windows.notificationserver.enabled", false);

// ============================================================================
// 19. CORE BASELINE SAFETY SETTINGS — KEEP THESE ENABLED
// These preserve browser update/blocklist/security mechanisms rather than disabling them.
// ============================================================================

user_pref("extensions.blocklist.enabled", true);
user_pref("security.dialog_enable_delay", 1000);
user_pref("extensions.webcompat.enable_shims", true);
user_pref("security.tls.version.enable-deprecated", false);
user_pref("extensions.webcompat-reporter.enabled", false);
user_pref("extensions.quarantinedDomains.enabled", true);

// ============================================================================
// 20. REFERENCES THAT WERE COMMENTED OUT IN THE ORIGINAL FILE
// These remain comments (inactive). Review a preference's current status before enabling it.
// ============================================================================

// Web compatibility/reporting and Mozilla domains:
// user_pref("browser.display.use_system_colors", "");
// user_pref("browser.urlbar.fakespot.featureGate", "");
// user_pref("browser.urlbar.pocket.featureGate", "");
// user_pref("security.OCSP.enabled", "");
// user_pref("security.OCSP.require", "");
// user_pref("browser.messaging-system.whatsNewPanel.enabled", false);
// user_pref("webchannel.allowObject.urlWhitelist", "");

// Optional Safe Browsing controls:
// user_pref("browser.safebrowsing.malware.enabled", false);
// user_pref("browser.safebrowsing.phishing.enabled", false);
// user_pref("browser.safebrowsing.downloads.enabled", false);
// user_pref("browser.safebrowsing.downloads.remote.url", "");
// user_pref("browser.safebrowsing.downloads.remote.block_potentially_unwanted", false);
// user_pref("browser.safebrowsing.downloads.remote.block_uncommon", false);
// user_pref("browser.safebrowsing.allowOverride", false);

// Optional WebRTC/media/legacy network controls:
// user_pref("media.peerconnection.ice.no_host", true);
// user_pref("media.gmp-provider.enabled", false);
// user_pref("network.http.altsvc.enabled", false);
// user_pref("network.http.referer.XOriginPolicy", 2);
// user_pref("network.http.referer.trimmingPolicy", 0);
// user_pref("network.http.referer.defaultPolicy", 2);
// user_pref("network.http.referer.defaultPolicy.pbmode", 2);
// user_pref("network.proxy.failover_direct", false);
// user_pref("network.proxy.allow_bypass", false);

// Optional session/history and permission controls:
// user_pref("browser.sessionstore.max_tabs_undo", 0);
// user_pref("browser.chrome.site_icons", false);
// user_pref("browser.taskbar.lists.enabled", false);
// user_pref("browser.taskbar.lists.frequent.enabled", false);
// user_pref("browser.taskbar.lists.recent.enabled", false);
// user_pref("browser.taskbar.lists.tasks.enabled", false);
// user_pref("dom.popup_allowed_events", "click dblclick mousedown pointerdown");
// user_pref("browser.download.forbid_open_with", true);
// user_pref("browser.download.folderList", 2);
// user_pref("permissions.memory_only", true);

// Optional RFP, locale, and privacy controls:
// user_pref("privacy.antitracking.enableWebcompat", false);
// user_pref("privacy.fingerprintingProtection.overrides", "");
// user_pref("privacy.fingerprintingProtection.granularOverrides", "");
// user_pref("privacy.fingerprintingProtection.remoteOverrides.enabled", false);
// user_pref("privacy.baselineFingerprintingProtection", true);
// user_pref("privacy.baselineFingerprintingProtection.granularOverrides", "");
// user_pref("privacy.baselineFingerprintingProtection.overrides", "");
// user_pref("privacy.resistFingerprinting.skipEarlyBlankFirstPaint", true);
// user_pref("privacy.resistFingerprinting.exemptedDomains", "*.example.invalid");
// user_pref("privacy.resistFingerprinting.letterboxing.dimensions", "");
// user_pref("browser.display.document_color_use", 1);
// user_pref("webgl.disabled", true);

// Optional miscellaneous hardening:
// user_pref("browser.privatebrowsing.autostart", true);
// user_pref("browser.cache.memory.enable", false);
// user_pref("browser.cache.memory.capacity", 0);
// user_pref("security.nocertdb", true);
// user_pref("browser.urlbar.maxRichResults", 0);
// user_pref("browser.taskbar.lists.enabled", false);
// user_pref("browser.download.folderList", 2);
// user_pref("browser.pagethumbnails.capturing_disabled", true);

// Optional old/deprecated search/predictor references (may be inert or absent on current builds):
// user_pref("network.predictor.enabled", false);
// user_pref("network.predictor.enable-prefetch", false);

// PrefsCleaner/reset markers in the original file; empty-string values were comments only.
// These inactive reset references are preserved as notes, not applied settings.
// user_pref("browser.zoom.siteSpecific", "");
// user_pref("device.sensors.enabled", "");
// user_pref("dom.enable_performance", "");
// user_pref("dom.enable_resource_timing", "");
// user_pref("dom.gamepad.enabled", "");
// user_pref("dom.maxHardwareConcurrency", "");
// user_pref("dom.w3c_touch_events.enabled", "");
// user_pref("dom.webaudio.enabled", "");
// user_pref("font.system.whitelist", "");
// user_pref("general.appname.override", "");
// user_pref("general.appversion.override", "");
// user_pref("general.buildID.override", "");
// user_pref("general.oscpu.override", "");
// user_pref("general.platform.override", "");
// user_pref("general.useragent.override", "");
// user_pref("general.useragent.override", "");
// user_pref("media.navigator.enabled", "");
// user_pref("media.video_stats.enabled", "");
// user_pref("media.webspeech.synth.enabled", "");
// user_pref("ui.use_standins_for_native_colors", "");
// user_pref("webgl.enable-debug-renderer-info", "");
