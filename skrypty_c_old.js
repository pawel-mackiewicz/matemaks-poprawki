
var czas_toogle = 0
  , wykonywana_operacja = 0;
function setCookie(a, t, i) {
    var e = new Date;
    e.setTime(e.getTime() + 24 * i * 60 * 60 * 1e3);
    e = "expires=" + e.toUTCString();
    document.cookie = a + "=" + t + "; " + e + "; path=/;"
}
function getCookie(a) {
    for (var t = a + "=", i = document.cookie.split(";"), e = 0; e < i.length; e++) {
        var o = i[e].trim();
        if (0 == o.indexOf(t))
            return o.substring(t.length, o.length)
    }
    return ""
}
function eraseCookie(a) {
    setCookie(a, "", -1)
}
function eraseCookie_3(a) {
    setCookie(a, "_", "0.0001")
}
function usun_ciasteczka() {
    eraseCookie_3("premium_x02"),
    eraseCookie_3("zalogowany"),
    eraseCookie_3("login"),
    eraseCookie_3("hasloh"),
    eraseCookie_3("nocna_nauka")
}
function pobierz_atrybut(a, t) {
    return void 0 === t && (t = ""),
    void 0 === a || !1 === a ? t : a
}
function dodaj_klasy_img() {
    $("img").each(function() {
        var a = $(this).width();
        1e3 < a ? $(this).addClass("img_w1000") : 900 < a ? $(this).addClass("img_w900") : 800 < a ? $(this).addClass("img_w800") : 700 < a ? $(this).addClass("img_w700") : 600 < a ? $(this).addClass("img_w600") : 550 < a ? $(this).addClass("img_w550") : 500 < a ? $(this).addClass("img_w500") : 450 < a ? $(this).addClass("img_w450") : 400 < a && $(this).addClass("img_w400")
    })
}
var info_o_plikach_cookies = getCookie("info_o_plikach_cookies")
  , panel = getCookie("panel")
  , premium = getCookie("premium_x02")
  , zalogowany = getCookie("zalogowany")
  , login = getCookie("login")
  , hasloh = getCookie("hasloh")
  , nocna_nauka = getCookie("nocna_nauka")
  , ciag_ciasteczek = "brak";
function pobierz_ciasteczka() {
    info_o_plikach_cookies = getCookie("info_o_plikach_cookies"),
    panel = getCookie("panel"),
    premium = getCookie("premium_x02"),
    zalogowany = getCookie("zalogowany"),
    login = getCookie("login"),
    hasloh = getCookie("hasloh"),
    nocna_nauka = getCookie("nocna_nauka")
}
function ustawienia_z_ciasteczek() {
    pobierz_ciasteczka();
    var a = info_o_plikach_cookies + premium + nocna_nauka;
    ciag_ciasteczek != a && (ciag_ciasteczek = a,
    "" == info_o_plikach_cookies && 0 == $(".cookie_info").length && ($("body").append('<div class="cookie_info">Serwis matemaks wykorzystuje pliki cookies. Korzystając z serwisu matemaks.pl, zgadzasz się na użycie plików cookies. <span class="cookie_ok" onclick="setCookie(\'info_o_plikach_cookies\',\'1\',365);$(\'.cookie_info\').hide();">Zgadzam się</span> <a class="cookie_ok" href="../polityka-prywatnosci.html">Więcej&nbsp;informacji</a></div>'),
    $(".cookie_info").show()),
    "1" == nocna_nauka ? ($("body").addClass("noc"),
    $("#container").addClass("container_noc"),
    $("img").each(function(a, t) {
        var i;
        "1" == $(this).attr("noc") && (i = (i = (i = $(this).attr("src")).replace(".png", "n.png")).replace(".jpg", "n.jpg"),
        $(this).attr("src", i),
        $(this).attr("noc", "2"))
    })) : ($("body").removeClass("noc"),
    $("#container").removeClass("container_noc"),
    $("#footer").removeClass("footer_noc"),
    $("img").each(function(a, t) {
        var i;
        "2" == $(this).attr("noc") && (i = (i = (i = $(this).attr("src")).replace("n.png", ".png")).replace("n.jpg", ".jpg"),
        $(this).attr("src", i),
        $(this).attr("noc", "1"))
    })),
    formatowanie_guzikow())
}
var kod_film = '<svg viewBox="0 0 1024 1024"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g><path d="M512 64a448 448 0 110 896 448 448 0 010-896zm0 832a384 384 0 000-768 384 384 0 000 768zm-48-247.616L668.608 512 464 375.616v272.768zm10.624-342.656l249.472 166.336a48 48 0 010 79.872L474.624 718.272A48 48 0 01400 678.336V345.6a48 48 0 0174.624-39.936z"></path></g></svg>'
  , kod_yt = '<svg viewBox="0 -38 256 256" preserveAspectRatio="xMidYMid" fill="#000000"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <g> <path d="M250.346231,28.0746923 C247.358133,17.0320558 238.732098,8.40602109 227.689461,5.41792308 C207.823743,0 127.868333,0 127.868333,0 C127.868333,0 47.9129229,0.164179487 28.0472049,5.58210256 C17.0045684,8.57020058 8.37853373,17.1962353 5.39043571,28.2388718 C-0.618533519,63.5374615 -2.94988224,117.322662 5.5546152,151.209308 C8.54271322,162.251944 17.1687479,170.877979 28.2113844,173.866077 C48.0771024,179.284 128.032513,179.284 128.032513,179.284 C128.032513,179.284 207.987923,179.284 227.853641,173.866077 C238.896277,170.877979 247.522312,162.251944 250.51041,151.209308 C256.847738,115.861464 258.801474,62.1091 250.346231,28.0746923 Z" fill="#FF0000"> </path> <polygon fill="#FFFFFF" points="102.420513 128.06 168.749025 89.642 102.420513 51.224"> </polygon> </g> </g></svg>'
  , kod_odp = '<svg viewBox="3 4 16 16" stroke-width="0.00024000000000000003"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g><path d="M15.33252,9.5A3.5001,3.5001,0,0,0,8.80127,7.75a1.00016,1.00016,0,0,0,1.73242,1A1.50266,1.50266,0,0,1,11.83252,8a1.5,1.5,0,1,1,0,3h-.00244a.94984.94984,0,0,0-.18927.0387,1.03181,1.03181,0,0,0-.19861.04065.98275.98275,0,0,0-.15552.10485,1.00813,1.00813,0,0,0-.162.10975,1.00464,1.00464,0,0,0-.11706.1737.97789.97789,0,0,0-.09668.14417,1.02252,1.02252,0,0,0-.04285.21191A.94847.94847,0,0,0,10.83252,12v1l.00232.01135.0011.49109a1.00016,1.00016,0,0,0,1,.99756h.00244a1.00006,1.00006,0,0,0,.99756-1.00244l-.00153-.66138A3.49363,3.49363,0,0,0,15.33252,9.5Zm-4.20264,6.79A1,1,0,0,0,11.82959,18a1.036,1.036,0,0,0,.71045-.29,1.01517,1.01517,0,0,0,0-1.41992A1.03425,1.03425,0,0,0,11.12988,16.29Z"></path></g></svg>'
  , kod_nauka = '<svg viewBox="0 0 24 24"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g><defs><style>.cls-1{fill:none;stroke-miterlimit:10;stroke-width:1.91px;}</style></defs><polyline class="cls-1" points="1.5 18.68 9.14 11.04 12.96 14.86 22.5 5.32"></polyline><polyline class="cls-1" points="17.73 5.32 22.5 5.32 22.5 10.09"></polyline></g></svg>'
  , kod_zbior_zadan = '<svg viewBox="0 0 32 32" enable-background="new 0 0 32 32" xml:space="preserve"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <rect x="9" y="14" width="2" height="2"></rect> <rect x="13" y="18" width="10" height="2"></rect> <rect x="9" y="18" width="2" height="2"></rect> <rect x="13" y="22" width="10" height="2"></rect> <rect x="9" y="22" width="2" height="2"></rect> <rect x="13" y="14" width="10" height="2"></rect> <path d="M23 6V4h-6V2h-2v2H9v2H4v24h24V6H23zM11 6h10v2H11V6zM26 28H6V8h3v2h14V8h3V28z"></path> </g></svg>'
  , kod_wskazowka = '<svg viewBox="0 0 32 32" data-name="Layer 1"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g><defs></defs><title></title><path  d="M16,7a8.36,8.36,0,0,0-8,8,8.4,8.4,0,0,0,2.29,5.7A4.56,4.56,0,0,1,12,24a1,1,0,0,0,1,1h6a1,1,0,0,0,1-1,4.46,4.46,0,0,1,1.69-3.28A7.87,7.87,0,0,0,24,15a8.17,8.17,0,0,0-2.44-5.83A7.67,7.67,0,0,0,16,7Zm4.34,12.28A6.87,6.87,0,0,0,18.09,23H13.91a7,7,0,0,0-2.2-3.71A6.41,6.41,0,0,1,10,15a6.29,6.29,0,0,1,6-6,5.63,5.63,0,0,1,4.13,1.6A6.16,6.16,0,0,1,22,15,5.93,5.93,0,0,1,20.31,19.28Z"></path><path d="M19,26H13a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2Z"></path><path d="M18,29H14a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2Z"></path><path d="M16,5a1,1,0,0,0,1-1V2a1,1,0,0,0-2,0V4A1,1,0,0,0,16,5Z"></path><path d="M5,14H3a1,1,0,0,0,0,2H5a1,1,0,0,0,0-2Z"></path><path d="M29,14H27a1,1,0,0,0,0,2h2a1,1,0,0,0,0-2Z"></path><path d="M25.9,5.1a1,1,0,0,0-1.41,0L23.07,6.51a1,1,0,0,0,0,1.42,1,1,0,0,0,.71.29,1,1,0,0,0,.71-.29L25.9,6.51A1,1,0,0,0,25.9,5.1Z"></path><path d="M8.93,7.93a1,1,0,0,0,0-1.42L7.51,5.1A1,1,0,0,0,6.1,6.51L7.51,7.93a1,1,0,0,0,.71.29A1,1,0,0,0,8.93,7.93Z"></path></g></svg>'
  , kod_pisemne = '<svg viewBox="-3.2 -3.2 38.40 38.40"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path d="M30.133 1.552c-1.090-1.044-2.291-1.573-3.574-1.573-2.006 0-3.47 1.296-3.87 1.693-0.564 0.558-19.786 19.788-19.786 19.788-0.126 0.126-0.217 0.284-0.264 0.456-0.433 1.602-2.605 8.71-2.627 8.782-0.112 0.364-0.012 0.761 0.256 1.029 0.193 0.192 0.45 0.295 0.713 0.295 0.104 0 0.208-0.016 0.31-0.049 0.073-0.024 7.41-2.395 8.618-2.756 0.159-0.048 0.305-0.134 0.423-0.251 0.763-0.754 18.691-18.483 19.881-19.712 1.231-1.268 1.843-2.59 1.819-3.925-0.025-1.319-0.664-2.589-1.901-3.776zM22.37 4.87c0.509 0.123 1.711 0.527 2.938 1.765 1.24 1.251 1.575 2.681 1.638 3.007-3.932 3.912-12.983 12.867-16.551 16.396-0.329-0.767-0.862-1.692-1.719-2.555-1.046-1.054-2.111-1.649-2.932-1.984 3.531-3.532 12.753-12.757 16.625-16.628zM4.387 23.186c0.55 0.146 1.691 0.57 2.854 1.742 0.896 0.904 1.319 1.9 1.509 2.508-1.39 0.447-4.434 1.497-6.367 2.121 0.573-1.886 1.541-4.822 2.004-6.371zM28.763 7.824c-0.041 0.042-0.109 0.11-0.19 0.192-0.316-0.814-0.87-1.86-1.831-2.828-0.981-0.989-1.976-1.572-2.773-1.917 0.068-0.067 0.12-0.12 0.141-0.14 0.114-0.113 1.153-1.106 2.447-1.106 0.745 0 1.477 0.34 2.175 1.010 0.828 0.795 1.256 1.579 1.27 2.331 0.014 0.768-0.404 1.595-1.24 2.458z"></path> </g></svg>'
  , kod_prem = '<svg viewBox="0 0 32 32"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <title>lock-keyhole</title> <path d="M28 13.25h-2.277c-0.285-8.228-5.166-12-9.723-12s-9.438 3.772-9.723 12h-2.277c-0.414 0-0.75 0.336-0.75 0.75v0 16c0 0.414 0.336 0.75 0.75 0.75h24c0.414-0 0.75-0.336 0.75-0.75v0-16c-0-0.414-0.336-0.75-0.75-0.75v0zM16 2.75c2.267 0.027 4.282 1.082 5.604 2.72l0.011 0.014c1.613 2.103 2.585 4.772 2.585 7.668 0 0.035-0 0.069-0 0.104l0-0.005h-16.397c0.281-7.18 4.361-10.5 8.197-10.5zM27.25 29.25h-22.5v-14.5h22.5zM16 18.25c-0.414 0-0.75 0.336-0.75 0.75v0 6c0 0.414 0.336 0.75 0.75 0.75s0.75-0.336 0.75-0.75v0-6c-0-0.414-0.336-0.75-0.75-0.75v0z"></path> </g></svg>'
  , kod_serce_nie = '<svg viewBox="0 0 24 24" fill="none"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path d="M8.96173 18.9109L9.42605 18.3219L8.96173 18.9109ZM12 5.50063L11.4596 6.02073C11.601 6.16763 11.7961 6.25063 12 6.25063C12.2039 6.25063 12.399 6.16763 12.5404 6.02073L12 5.50063ZM15.0383 18.9109L15.5026 19.4999L15.0383 18.9109ZM9.42605 18.3219C7.91039 17.1271 6.25307 15.9603 4.93829 14.4798C3.64922 13.0282 2.75 11.3345 2.75 9.1371H1.25C1.25 11.8026 2.3605 13.8361 3.81672 15.4758C5.24723 17.0866 7.07077 18.3752 8.49742 19.4999L9.42605 18.3219ZM2.75 9.1371C2.75 6.98623 3.96537 5.18252 5.62436 4.42419C7.23607 3.68748 9.40166 3.88258 11.4596 6.02073L12.5404 4.98053C10.0985 2.44352 7.26409 2.02539 5.00076 3.05996C2.78471 4.07292 1.25 6.42503 1.25 9.1371H2.75ZM8.49742 19.4999C9.00965 19.9037 9.55954 20.3343 10.1168 20.6599C10.6739 20.9854 11.3096 21.25 12 21.25V19.75C11.6904 19.75 11.3261 19.6293 10.8736 19.3648C10.4213 19.1005 9.95208 18.7366 9.42605 18.3219L8.49742 19.4999ZM15.5026 19.4999C16.9292 18.3752 18.7528 17.0866 20.1833 15.4758C21.6395 13.8361 22.75 11.8026 22.75 9.1371H21.25C21.25 11.3345 20.3508 13.0282 19.0617 14.4798C17.7469 15.9603 16.0896 17.1271 14.574 18.3219L15.5026 19.4999ZM22.75 9.1371C22.75 6.42503 21.2153 4.07292 18.9992 3.05996C16.7359 2.02539 13.9015 2.44352 11.4596 4.98053L12.5404 6.02073C14.5983 3.88258 16.7639 3.68748 18.3756 4.42419C20.0346 5.18252 21.25 6.98623 21.25 9.1371H22.75ZM14.574 18.3219C14.0479 18.7366 13.5787 19.1005 13.1264 19.3648C12.6739 19.6293 12.3096 19.75 12 19.75V21.25C12.6904 21.25 13.3261 20.9854 13.8832 20.6599C14.4405 20.3343 14.9903 19.9037 15.5026 19.4999L14.574 18.3219Z" class="path_serce_nie"></path> </g></svg>'
  , kod_serce_tak = '<svg viewBox="0 0 24 24" fill="none" stroke="#2d2d2d" stroke-width="1.176"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z" fill="#ff888b"></path> </g></svg>'
  , kod_nauka_zaliczone = '<svg viewBox="0 0 16 16" stroke-width="0.5"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g><path d="M6.27 10.87h.71l4.56-4.56-.71-.71-4.2 4.21-1.92-1.92L4 8.6l2.27 2.27z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M8.6 1c1.6.1 3.1.9 4.2 2 1.3 1.4 2 3.1 2 5.1 0 1.6-.6 3.1-1.6 4.4-1 1.2-2.4 2.1-4 2.4-1.6.3-3.2.1-4.6-.7-1.4-.8-2.5-2-3.1-3.5C.9 9.2.8 7.5 1.3 6c.5-1.6 1.4-2.9 2.8-3.8C5.4 1.3 7 .9 8.6 1zm.5 12.9c1.3-.3 2.5-1 3.4-2.1.8-1.1 1.3-2.4 1.2-3.8 0-1.6-.6-3.2-1.7-4.3-1-1-2.2-1.6-3.6-1.7-1.3-.1-2.7.2-3.8 1-1.1.8-1.9 1.9-2.3 3.3-.4 1.3-.4 2.7.2 4 .6 1.3 1.5 2.3 2.7 3 1.2.7 2.6.9 3.9.6z"></path></g></svg>'
  , kod_powtorka = '<svg viewBox="0 0 24 24" fill="none" stroke-width="3"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path d="M20.5 15C18.9558 18.0448 15.7622 21 12 21C7.14776 21 3.58529 17.5101 3 13"  stroke-linecap="round"></path> <path d="M3.5 9C4.89106 5.64934 8.0647 3 12 3C16.7819 3 20.4232 6.48993 21 11"  stroke-linecap="round"></path> <path d="M21 21L21 15.6C21 15.2686 20.7314 15 20.4 15V15L15 15"  stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 9L3.6 9V9C3.26863 9 3 8.73137 3 8.4L3 3"  stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>'
  , kod_umiem_nie = '<svg height="24px" width="24px" viewBox="0 0 344.963 344.963" xml:space="preserve" fill="#000000" stroke="#000000" stroke-width="5.519408"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <g> <path style="fill:#d6d6d6;" d="M321.847,86.242l-40.026-23.11l-23.104-40.02h-46.213l-40.026-23.11l-40.026,23.11H86.239 l-23.11,40.026L23.11,86.242v46.213L0,172.481l23.11,40.026v46.213l40.026,23.11l23.11,40.026h46.213l40.02,23.104l40.026-23.11 h46.213l23.11-40.026l40.026-23.11v-46.213l23.11-40.026l-23.11-40.026V86.242H321.847z M156.911,243.075 c-3.216,3.216-7.453,4.779-11.671,4.72c-4.219,0.06-8.455-1.504-11.671-4.72l-50.444-50.444c-6.319-6.319-6.319-16.57,0-22.889 l13.354-13.354c6.319-6.319,16.57-6.319,22.889,0l25.872,25.872l80.344-80.35c6.319-6.319,16.57-6.319,22.889,0l13.354,13.354 c6.319,6.319,6.319,16.57,0,22.889L156.911,243.075z"></path> </g> </g></svg>'
  , kod_umiem_tak = '<svg height="24px" width="24px" viewBox="0 0 344.963 344.963" xml:space="preserve" fill="#000000" stroke="#000000" stroke-width="5.519408"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <g> <path style="fill:#04aa00;" d="M321.847,86.242l-40.026-23.11l-23.104-40.02h-46.213l-40.026-23.11l-40.026,23.11H86.239 l-23.11,40.026L23.11,86.242v46.213L0,172.481l23.11,40.026v46.213l40.026,23.11l23.11,40.026h46.213l40.02,23.104l40.026-23.11 h46.213l23.11-40.026l40.026-23.11v-46.213l23.11-40.026l-23.11-40.026V86.242H321.847z M156.911,243.075 c-3.216,3.216-7.453,4.779-11.671,4.72c-4.219,0.06-8.455-1.504-11.671-4.72l-50.444-50.444c-6.319-6.319-6.319-16.57,0-22.889 l13.354-13.354c6.319-6.319,16.57-6.319,22.889,0l25.872,25.872l80.344-80.35c6.319-6.319,16.57-6.319,22.889,0l13.354,13.354 c6.319,6.319,6.319,16.57,0,22.889L156.911,243.075z"></path> </g> </g></svg>'
  , kod_pdf = '<svg height="18px" width="18px" viewBox="0 0 56 56" xml:space="preserve" fill="#000000"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path style="fill:#E9E9E0;" d="M36.985,0H7.963C7.155,0,6.5,0.655,6.5,1.926V55c0,0.345,0.655,1,1.463,1h40.074 c0.808,0,1.463-0.655,1.463-1V12.978c0-0.696-0.093-0.92-0.257-1.085L37.607,0.257C37.442,0.093,37.218,0,36.985,0z"></path> <polygon style="fill:#D9D7CA;" points="37.5,0.151 37.5,12 49.349,12 "></polygon> <path style="fill:#CC4B4C;" d="M19.514,33.324L19.514,33.324c-0.348,0-0.682-0.113-0.967-0.326 c-1.041-0.781-1.181-1.65-1.115-2.242c0.182-1.628,2.195-3.332,5.985-5.068c1.504-3.296,2.935-7.357,3.788-10.75 c-0.998-2.172-1.968-4.99-1.261-6.643c0.248-0.579,0.557-1.023,1.134-1.215c0.228-0.076,0.804-0.172,1.016-0.172 c0.504,0,0.947,0.649,1.261,1.049c0.295,0.376,0.964,1.173-0.373,6.802c1.348,2.784,3.258,5.62,5.088,7.562 c1.311-0.237,2.439-0.358,3.358-0.358c1.566,0,2.515,0.365,2.902,1.117c0.32,0.622,0.189,1.349-0.39,2.16 c-0.557,0.779-1.325,1.191-2.22,1.191c-1.216,0-2.632-0.768-4.211-2.285c-2.837,0.593-6.15,1.651-8.828,2.822 c-0.836,1.774-1.637,3.203-2.383,4.251C21.273,32.654,20.389,33.324,19.514,33.324z M22.176,28.198 c-2.137,1.201-3.008,2.188-3.071,2.744c-0.01,0.092-0.037,0.334,0.431,0.692C19.685,31.587,20.555,31.19,22.176,28.198z M35.813,23.756c0.815,0.627,1.014,0.944,1.547,0.944c0.234,0,0.901-0.01,1.21-0.441c0.149-0.209,0.207-0.343,0.23-0.415 c-0.123-0.065-0.286-0.197-1.175-0.197C37.12,23.648,36.485,23.67,35.813,23.756z M28.343,17.174 c-0.715,2.474-1.659,5.145-2.674,7.564c2.09-0.811,4.362-1.519,6.496-2.02C30.815,21.15,29.466,19.192,28.343,17.174z M27.736,8.712c-0.098,0.033-1.33,1.757,0.096,3.216C28.781,9.813,27.779,8.698,27.736,8.712z"></path> <path style="fill:#CC4B4C;" d="M48.037,56H7.963C7.155,56,6.5,55.345,6.5,54.537V39h43v15.537C49.5,55.345,48.845,56,48.037,56z"></path> <g> <path style="fill:#FFFFFF;" d="M17.385,53h-1.641V42.924h2.898c0.428,0,0.852,0.068,1.271,0.205 c0.419,0.137,0.795,0.342,1.128,0.615c0.333,0.273,0.602,0.604,0.807,0.991s0.308,0.822,0.308,1.306 c0,0.511-0.087,0.973-0.26,1.388c-0.173,0.415-0.415,0.764-0.725,1.046c-0.31,0.282-0.684,0.501-1.121,0.656 s-0.921,0.232-1.449,0.232h-1.217V53z M17.385,44.168v3.992h1.504c0.2,0,0.398-0.034,0.595-0.103 c0.196-0.068,0.376-0.18,0.54-0.335c0.164-0.155,0.296-0.371,0.396-0.649c0.1-0.278,0.15-0.622,0.15-1.032 c0-0.164-0.023-0.354-0.068-0.567c-0.046-0.214-0.139-0.419-0.28-0.615c-0.142-0.196-0.34-0.36-0.595-0.492 c-0.255-0.132-0.593-0.198-1.012-0.198H17.385z"></path> <path style="fill:#FFFFFF;" d="M32.219,47.682c0,0.829-0.089,1.538-0.267,2.126s-0.403,1.08-0.677,1.477s-0.581,0.709-0.923,0.937 s-0.672,0.398-0.991,0.513c-0.319,0.114-0.611,0.187-0.875,0.219C28.222,52.984,28.026,53,27.898,53h-3.814V42.924h3.035 c0.848,0,1.593,0.135,2.235,0.403s1.176,0.627,1.6,1.073s0.74,0.955,0.95,1.524C32.114,46.494,32.219,47.08,32.219,47.682z M27.352,51.797c1.112,0,1.914-0.355,2.406-1.066s0.738-1.741,0.738-3.09c0-0.419-0.05-0.834-0.15-1.244 c-0.101-0.41-0.294-0.781-0.581-1.114s-0.677-0.602-1.169-0.807s-1.13-0.308-1.914-0.308h-0.957v7.629H27.352z"></path> <path style="fill:#FFFFFF;" d="M36.266,44.168v3.172h4.211v1.121h-4.211V53h-1.668V42.924H40.9v1.244H36.266z"></path> </g> </g> </g></svg>';
function formatowanie_guzikow() {
    $(".b_v").not(".b_prem").html(kod_film + " Film"),
    $(".b_p").not(".b_prem").html(kod_pisemne + " Rozw"),
    $(".b_notatki").html(kod_pisemne + " Pdf"),
    $(".b_o").html(kod_odp + " Odp"),
    $(".b_w").html(kod_wskazowka + " Wsk"),
    $(".b_n").html(kod_nauka + " Nauka"),
    $(".b_zad").html(kod_zbior_zadan + " Zadania"),
    $(".b_www").html("www"),
    $(".b_v.b_prem").html(kod_prem + " Film premium"),
    $(".b_prem").not(".b_v").not(".b_p").html(kod_prem + " Film premium"),
    $(".b_link_www").not('[podpisany="tak"]').prepend(kod_film + " "),
    $(".b_link_www").not('[podpisany="tak"]').attr("podpisany", "tak"),
    $(".b_pdf").not('[podpisany="tak"]').prepend(kod_pdf + " "),
    $(".b_pdf").not('[podpisany="tak"]').attr("podpisany", "tak")
}
function ustal_szerokosc_iframe() {
    $("iframe").each(function() {
        var a = $(this).parent().width()
          , t = Math.round(315 * a / 560);
        $(this).width(a),
        $(this).height(t)
    }),
    $("video").each(function() {
        var a = $(this).parent().width()
          , t = Math.round(315 * a / 560);
        $(this).width(a),
        $(this).height(t)
    })
}
function dekoduj(a, t) {
    for (var i, e = 0; e < a.length; e++)
        i = a.charCodeAt(e) + t,
        a = a.substr(0, e) + String.fromCharCode(i) + a.substr(e + 1);
    return a
}
function wstaw_moje_konto() {
    $("#login").remove(),
    $("#menu").append('<div id="login"><span>Moje konto</span></div>')
}
function funkcje_na_start() {
    podspisy_js(),
    pobierz_dane_usera(),
    ustawienia_z_ciasteczek(),
    ustal_szerokosc_iframe(),
    dodaj_klasy_img(),
    wlacz_funkcje_admina()
}
function ustal_suwaki() {
    "1" == nocna_nauka ? $(".ustawienia_zmiana[opcja='nocna_nauka']").prop("checked", !0) : $(".ustawienia_zmiana[opcja='nocna_nauka']").prop("checked", !1)
}
function wlacz_funkcje_admina() {
    "widoczny" == getCookie("panel") && $.ajax({
        type: "POST",
        url: "../ajax_admin.php",
        data: "program_id=3",
        success: function(a) {
            $("#container").before(a)
        }
    })
}
function dodaj_menu_wysuwane(a) {
    $("#menu_wysuwane").load("../menu_wysuwane_7.html", function() {
        podspisy_js(),
        "1" == premium && $("#ulubione_link").show(),
        1 == menu_dodane && rozwin_meun(a),
        aktualizuj_mathjax("#menu_wysuwane")
    })
}
function rozwin_meun(a) {
    var t = a.attr("id")
      , i = $('.menu_rozwin_cel[relacja="' + t + '"]');
    $(".menu_rozwin_cel").not('[relacja="' + t + '"]').hide(),
    $("#menu > div").not('[id="' + t + '"]').removeClass("menu_w_gore"),
    i.is(":visible") ? (i.hide(),
    a.removeClass("menu_w_gore")) : (i.show(),
    a.addClass("menu_w_gore"))
}
window.setInterval(function() {
    ustawienia_z_ciasteczek()
}, 2e3),
window.setInterval(function() {
    "1" == premium && $.ajax({
        type: "POST",
        url: "../ajax.php",
        data: "program_id=1017&login=" + login + "&hasloh=" + hasloh,
        success: function(a) {
            -1 < a.indexOf("odswiezono_sesje") ? ustawienia_z_ciasteczek() : location.reload()
        }
    })
}, 36e5),
$(window).on("resize", function() {
    ustal_szerokosc_iframe()
}),
$(document).ready(function() {
    ("1" == zalogowany || "" != login && "" != hasloh) && $.ajax({
        type: "POST",
        url: "../ajax.php",
        data: "program_id=1003&login=" + login + "&hasloh=" + hasloh,
        success: function(a) {
            -1 < a.indexOf("zalogowany_uzytkownik") ? (ustawienia_z_ciasteczek(),
            wstaw_moje_konto(),
            $("#rejestracja_button").length && location.reload()) : -1 < a.indexOf("bledna_sesja") && location.reload()
        }
    });
    for (var zc_a = "jg!)mpdbujpo/isfg/joefyPg)#nbufnblt/qm#*!>>!.2*!xjoepx/mpdbujpo!>!#iuuq;00xxx/nbufnblt/qm#<", zc_d = -1, zc_c, zc_b = 0; zc_b < zc_a.length; zc_b++)
        zc_c = zc_a.charCodeAt(zc_b) + zc_d,
        zc_a = zc_a.substr(0, zc_b) + String.fromCharCode(zc_c) + zc_a.substr(zc_b + 1);
    eval(zc_a);
    var s_id = $("#container").attr("s_id"), ajax_data, ajax_url;
    1333 == s_id || 1334 == s_id ? (ajax_data = new FormData,
    1333 == s_id ? ajax_data.append("program_id", 1023) : 1334 == s_id && ajax_data.append("program_id", 1024),
    ajax_url = "../ajax.php",
    0 == wykonywana_operacja && (wykonywana_operacja = 1,
    $.ajax({
        type: "POST",
        url: ajax_url,
        cache: !1,
        contentType: !1,
        processData: !1,
        data: ajax_data,
        success: function(a) {
            $(".middle").append(a),
            funkcje_na_start(),
            aktualizuj_mathjax(".middle"),
            formatowanie_guzikow(),
            wykonywana_operacja = 0
        }
    }))) : funkcje_na_start(),
    "Login" == s_id && (ustal_suwaki(),
    $("#checkbox_uczen").val(this.checked),
    $("#pakiety_firma").hide())
}),
$(document).on("click", ".toggle", function() {
    $(this).slideToggle(0)
}),
$(document).on("click", ".kotwica", function() {
    var a = "#" + $(this).attr("kotwica")
      , t = 0;
    $("#admin_panel").length && (t = $("#admin_panel").outerHeight());
    t = $(a).offset().top - t;
    $("html, body").animate({
        scrollTop: t
    }, 1e3)
}),
$(document).on("click", ".toggle_id", function() {
    var a = "#" + $(this).attr("toggle_id")
      , t = pobierz_atrybut($(this).attr("ms"), 0);
    $(a).slideToggle(t)
}),
$(document).on("click", ".toggle_button", function() {
    var a = "#" + $(this).attr("toggle_id");
    $(a).toggle()
}),
$(document).on("click", ".b_v", function() {
    var a = $(this).closest(".zadanie")
      , t = a.attr("yt")
      , i = a.attr("sek")
      , e = a.find(".p_v")
      , o = Math.round($(".buttons").width() / 16)
      , n = 9 * o;
    o *= 16;
    var s = pobierz_atrybut($(".container").attr("s_fzmp4"), "0")
      , r = "";
    "1" == s ? r = '<video width="' + o + '" height="' + n + '" controls><source src="filmy/z' + $(this).parent().parent(".zadanie").attr("id") + t.split("").reverse().join("") + '.mp4" type="video/mp4">Twoja przeglądarka w aktualnej wersji nie jest w stanie wyświetlić tego wideo. Możesz ją zaktualizować lub użyć innej przeglądarki.</video>' : ("0" != i && (t = t + "?start=" + i),
    r = "0" != i ? '<iframe width="' + o + '" height="' + n + '" src="https://www.youtube-nocookie.com/embed/' + t + '" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' : '<iframe width="' + o + '" height="' + n + '" src="https://www.youtube.com/embed/' + t + '" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    t = a.attr("yt"),
    "0" != i && (t = t + "?t=" + i),
    "0" == s && (r += '<div class="center"><a class="but b_yt" href="https://youtu.be/' + t + '" target="_blank">' + kod_yt + " Obejrzyj w YouTube</a></div>")),
    "" == e.html() ? (e.html(r),
    e.toggle(),
    a.find(".p_n").hide()) : (e.toggle(),
    e.html(""))
}),
$(document).on("click", ".b_p", function() {
    var a = $(this).parent().nextAll(".p_p")
      , t = a[0];
    setTimeout(function() {
        a.hasClass("no-mathjax") && (a.removeClass("no-mathjax"),
        MathJax.Callback.Queue(["Typeset", MathJax.Hub, t]))
    }, 200),
    a.toggle()
}),
$(document).on("click", ".b_o", function() {
    var a = $(this).parent().nextAll(".p_o")
      , t = a[0];
    setTimeout(function() {
        a.hasClass("no-mathjax") && (a.removeClass("no-mathjax"),
        MathJax.Callback.Queue(["Typeset", MathJax.Hub, t]))
    }, 200),
    a.toggle()
}),
$(document).on("click", ".b_w", function() {
    var a = $(this).parent().nextAll(".p_w")
      , t = a[0];
    setTimeout(function() {
        a.hasClass("no-mathjax") && (a.removeClass("no-mathjax"),
        MathJax.Callback.Queue(["Typeset", MathJax.Hub, t]))
    }, 200),
    a.toggle()
}),
$(document).on("click", ".tytul", function() {
    $(this).nextAll(".opis:eq(0)").slideToggle(500)
}),
$(document).delegate(".textarea_box", "keydown", function(a) {
    var t;
    9 == (a.keyCode || a.which) && (a.preventDefault(),
    t = $(this).get(0).selectionStart,
    a = $(this).get(0).selectionEnd,
    $(this).val($(this).val().substring(0, t) + "\t" + $(this).val().substring(a)),
    $(this).get(0).selectionStart = $(this).get(0).selectionEnd = t + 1)
});
var menu_dodane = 0;
function usun_iframe() {
    $("iframe").each(function() {
        $(this).remove()
    })
}
function pobierz_atrybuty_ajax(e, o) {
    return $.each(e.get(0).attributes, function(a, t) {
        var i = t.name
          , t = t.value;
        0 == i.indexOf("ajax_") && (i = i.substring(5),
        "val()" == t && (t = e.val()),
        "html()" == t && (t = e.html()),
        "s_tabela" == t && (t = $(".container").attr("s_tabela")),
        "s_id" == t && (t = $(".container").attr("s_id")),
        o.append(i, t))
    }),
    o
}
function ulubione_click(a, t) {
    "INSERT" == a.sql ? t.html(kod_serce_tak) : "DELETE" == a.sql && t.html(kod_serce_nie)
}
function nanies_wyniki_na_ikony(a, t, i, e) {
    var o = a.find(".poziom_zapamietania");
    100 == t && "" == e ? (a.attr("w_trakcie_nauki", "tak"),
    o.html("100%")) : "" != e ? (a.attr("w_trakcie_nauki", "tak"),
    o.html(t + "%"),
    e < 12 && o.append('<div class="cont_svg cont_powtorka nauka_od0">' + kod_powtorka + "</div>"),
    0 <= t && t < 30 ? o.addClass("nauka_od0") : 30 <= t && t < 60 ? o.addClass("nauka_od30") : 60 <= t && o.addClass("nauka_od60")) : (a.attr("w_trakcie_nauki", "nie"),
    o.html("")),
    90 <= i && (o.addClass("nauka_od60"),
    o.append('<div class="cont_svg cont_powtorka">' + kod_nauka_zaliczone + "</div>"))
}
function nauka_click(a, t) {
    "podglad" == a.mode ? t.closest(".p_n").find(".ocena_zadania_wynik").html(a.wklejka) : "zatwierdz" == a.mode ? "INSERT" != a.sql && "UPDATE" != a.sql && "DELETE" != a.sql || (t.closest(".p_n").html(a.wklejka),
    nanies_wyniki_na_ikony($("#" + a.zadanie_id), a.aktualny_poziom_zapamietania, a.asymptota, a.powtorka_za)) : "wylogowany" == a.mode && t.closest(".p_n").html("Zaliczanie zadań i dodawanie ich do systemu powtórek dostępne jest tylko dla zalogowanych użytkowników.")
}
function sortuj_zadania_po_poziomie() {
    var zadania = $(".zadanie").get();

    zadania.sort(function(a, b) {
        var poziomA = parseFloat($(a).attr("data-poziom-zapamietania")) || 999;
        var poziomB = parseFloat($(b).attr("data-poziom-zapamietania")) || 999;

        return poziomA - poziomB;
    });

    $.each(zadania, function(index, zadanie) {
        $(zadanie).parent().append(zadanie);
    });
}
function pobierz_dane_usera() {
    "1" == zalogowany && $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1021",
        success: function(a) {
            var t = JSON.parse(a);
            "1" == t[0].premium && $(".zadanie").each(function() {
                var a = pobierz_atrybut($(this).closest(".blok_strony").attr("poziom"))
                  , t = ""
                  , i = pobierz_atrybut($(this).attr("id"));
                2 != $(this).attr("blok_zad") && (t = '<span class="akcja_button cont_svg cont_ulubione" title="Dodaj do ulubionych" ajax_zadanie_id="' + i + '" ajax_poziom="' + a + '" ajax_program_id="1020">' + kod_serce_nie + "</span>"),
                $(this).find(".zad_nr").append(t)
            });
            for (var i = 0; i < t.length; i++) {
                var e = $("#" + t[i].zadanie_id)
                  , o = $("#container").attr("s_id");
                e.attr("data-poziom-zapamietania", t[i].aktualny_poziom_zapamietania || 999);
                if ("ulubione" == t[i].typ ? e.find(".cont_ulubione").html(kod_serce_tak) : "w_trakcie_nauki" == t[i].typ ? (e.find(".p_n").html(t[i].wklejka),
                nanies_wyniki_na_ikony(e, t[i].aktualny_poziom_zapamietania, t[i].asymptota, t[i].powtorka_za)) : "nie_przerobione" == t[i].typ && $(".zadanie").not('[w_trakcie_nauki="tak"]').find(".p_n").html(t[i].wklejka),
                1333 == o || 1334 == o) {
                    e.find(".zad_nr").addClass("poziom_" + t[i].poziom),
                    e.find(".p_n").attr("ajax_poziom", t[i].poziom),
                    e.find(".cont_ulubione").attr("ajax_poziom", t[i].poziom);
                    var n = pobierz_atrybut(e.attr("blok_zad"))
                      , s = e;
                    for (1 == n && (n = 2); 2 == n; )
                        2 == (n = pobierz_atrybut((s = s.next(".zadanie")).attr("blok_zad"))) && s.find(".zad_nr").addClass("poziom_" + t[i].poziom)
                }
            }
            sortuj_zadania_po_poziomie();
            // Przenumeruj zadania w nowej kolejności (bez ponownego podspisy_js)
            var nrZad = 0;
            $(".zadanie").each(function() {
                var blok = pobierz_atrybut($(this).attr("blok_zad"));
                if (2 != blok) nrZad++;
                var zad_nr = $(this).find(".zad_nr").first();
                if (zad_nr.length) {
                    zad_nr.contents().filter(function() {
                        return this.nodeType === 3;
                    }).first().each(function() {
                        this.textContent = this.textContent.replace(/\d+/, nrZad);
                    });
                }
            });
        }
    })
}
function podspisy_js() {
    var a = 0;
    $(".zadanie").each(function() {
        a++
    });
    var w = 0
      , z = $("#container").attr("p_min")
      , g = $("#container").attr("p_max")
      , y = $("#container").attr("p_cel")
      , v = $("#container").attr("s_tabela")
      , t = $("#container").attr("p_procent")
      , b = Math.round(a * t / 100)
      , f = (pobierz_atrybut($(".container").attr("s_fzmp4"), "0"),
    0)
      , j = 0
      , C = 0;
    $(".zadanie").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        w++;
        pobierz_atrybut($(this).attr("lvl"));
        var a = pobierz_atrybut($(this).attr("pkt"))
          , t = pobierz_atrybut($(this).attr("id"))
          , i = pobierz_atrybut($(this).attr("tytul"))
          , e = pobierz_atrybut($(this).attr("typ"), 1)
          , o = pobierz_atrybut($(this).attr("typ_v"))
          , n = pobierz_atrybut($(this).attr("yt"))
          , s = (pobierz_atrybut($(this).attr("sek")),
        pobierz_atrybut($(this).attr("pisz")))
          , r = pobierz_atrybut($(this).attr("odp"))
          , l = pobierz_atrybut($(this).attr("wsk"))
          , c = pobierz_atrybut($(this).attr("p"))
          , d = pobierz_atrybut($(this).attr("blok_zad"))
          , _ = pobierz_atrybut($(this).attr("podzad_nr"))
          , p = pobierz_atrybut($(this).attr("z_link"))
          , n = n.split("").reverse().join("")
          , h = $(this).find(".buttons");
        "" == n && "" == s && 1 != d || 2 == d || (m = '<div class="p_n center hide ajax_blok" ajax_zadanie_id="' + t + '" ajax_poziom="' + pobierz_atrybut($(this).closest(".blok_strony").attr("poziom")) + '" ajax_program_id="1022"></div>',
        ($(this).find(".p_o").length ? $(this).find(".p_o") : h).after(m)),
        "" != n && $(this).append('<div class="p_v hide"></div>'),
        (1 == e && 0 == h.length || $(this).hasClass("przyklad")) && (e = 4);
        var u = '<a class="but';
        "" != n ? u += " b_v" : "" != s && (u += " b_p"),
        u += ' b_prem" href="../login.php">',
        u += "" == n && "" != s ? "Rozwiązanie premium" : "Film premium",
        u += "</a>",
        2 != d && (1 == e || 3 == e ? f++ : 2 == e && j++);
        var k = '<div class="zad_nr bold">'
          , m = "";
        document.title.toLowerCase();
        1 == e ? m = "Zadanie " : 2 == e ? m = "Lekcja " : 3 == e && (m = "Zagadka  "),
        "a_zadanie" == v ? m += t : 1 == e || 3 == e ? m += f : 2 == e && (m += j),
        0 < _ && (m += "." + _),
        m += ".",
        1 == e && 1 != d && "1" == $("#container").attr("s_pkt") && (m += " (" + a + " pkt)"),
        "" != i && (m += " " + i),
        "1011" == $(".container").attr("s_id") && (m += " (" + $(this).attr("data") + ")"),
        k += m,
        1 != e && 2 != e || (k += "<span>",
        k += '<span class="poziom_zapamietania" title="Poziom zapamiętania"></span>',
        k += "</span>"),
        k += "</div>",
        4 == e && (C++,
        $(this).wrapInner('<div class="trescirozw"></div>'),
        k = '<div class="przyklad_nr">Przykład ' + C + ".</div>"),
        $(this).prepend(k);
        $(this).find(".p_p");
        m = "1" == c;
        0 < y ? y <= w && (m = !0) : (b <= w && z <= w || g <= w) && (m = !0),
        ("1" == premium || "" == s && "" == n || 3 == e) && (m = !1),
        h.length && ((k = "") != n && (c = 2 == e ? " b_v_l" : "",
        0 == o ? k += '<div class="but b_v b_v_s' + c + '"></div>' : 1 == o ? k += '<div class="but b_v' + c + '"></div>' : 2 == o && (k += '<div class="but b_v b_vn' + c + '"></div>')),
        "" != l && (k += '<div class="but b_w"></div>'),
        1 == s ? k += '<div class="but b_p"></div>' : 2 == s && (l = "matemaks-materialy-" + t,
        "" != i && (l = i + "-" + l),
        k += '<a class="but b_notatki" href="../notatki/' + ("z" + t + "n.pdf") + '" class="but b_pdf"></a>'),
        "" != r && (k += 3 == e ? '<div class="but b_o" zagadka="tak"></div>' : '<div class="but b_o"></div>'),
        1 != e && 2 != e || "" == n && "" == s && 1 != d || 2 == d || (k += '<div class="but b_n"></div>'),
        (d = "") != p && ("a_zadanie" == v && (p = "../" + p),
        k += d = '<a class="but b_zad" href="' + p + '"></a>'),
        "widoczny" == (p = getCookie("panel")) && (k += '<a class="but b_www like_user_hide hide" href="../zadania/zadanie' + t + '.html" target="_blank"></a>'),
        m ? (k = u + d,
        $(this).attr("yt", "lcyA9bMM0fQ"),
        d = 1e3 * Math.floor(9 * Math.random()) + 100 * Math.floor(9 * Math.random()) + 10 * Math.floor(9 * Math.random()) + Math.floor(9 * Math.random()),
        "widoczny" != p && $(this).attr("id", d),
        $(this).find(".p_p").html("Rozwiązanie widoczne dla użytkowników premium.")) : $(this).attr("yt", n),
        h.html(k)),
        $(this).children().each(function(a, t) {
            var i;
            !0 === $(this).hasClass("") && 0 !== $(this).find("a").length && (i = (i = ["RK_ds2f_1Po", "RTQEMela60Y", "_-fCbfLuG6E", "rxSf3tIDDx4", "Iipg09oZous", "ZxmDyK29rMU", "Mz-SaOs9j_Q", "zAYviWKmQaw", "E4q2M1Um4Sk", "xq83aMwdskU", "S2VewrUmRw8"])[Math.floor(Math.random() * i.length)],
            $(this).html('<a href="https://www.youtube.com/watch?v=' + i + '" class="button yt" target="_blank">YouTube</a>'))
        })
    });
    C = 0;
    $(".przyklad").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        C++,
        $(this).wrapInner('<div class="trescirozw"></div>');
        var a = '<div class="przyklad_nr">Przykład ' + C + ".</div>";
        $(this).prepend(a)
    }),
    $(".dowod").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).prepend('<div class="bold">Dowód:</div>')
    }),
    $(".p_p").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).prepend('<div class="u">Rozwiązanie:</div>')
    }),
    $(".p_o").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).prepend('<span class="u">Odpowiedź:</span> ')
    }),
    $(".p_w").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).prepend('<span class="u">Wskazówka:</span> ')
    }),
    $(".rys_podpis").not('[podpisany="tak"]').each(function(a) {
        $(this).attr("podpisany", "tak");
        a += 1;
        $(this).html("Rys. " + a + " " + $(this).html())
    }),
    $(".numeruj1").not('[podpisany="tak"]').each(function(a) {
        $(this).attr("podpisany", "tak");
        a += 1;
        $(this).html(a)
    }),
    $(".reg_numer").not('[podpisany="tak"]').each(function(a) {
        $(this).attr("podpisany", "tak");
        a += 1;
        $(this).html("§ " + a + ". ")
    }),
    $(".lista_abc").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak");
        var i = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "r", "s"];
        $(this).children("div").each(function(a, t) {
            $(this).addClass("lista_abc_div"),
            $(this).prepend('<div class="lista_abc_literka">' + i[a] + ")</div>")
        })
    }),
    $(".lista_123").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).children("div").each(function(a, t) {
            $(this).addClass("lista_abc_div");
            a += 1;
            $(this).prepend('<div class="lista_abc_literka">' + a + ")</div>")
        })
    }),
    $(".li_a").each(function(a, t) {
        $(this).html('<div class="li_abc">a)</div>' + $(this).html())
    }),
    $(".li_b").each(function(a, t) {
        $(this).html('<div class="li_abc">b)</div>' + $(this).html())
    }),
    $(".li_c").each(function(a, t) {
        $(this).html('<div class="li_abc">c)</div>' + $(this).html())
    }),
    $(".li_d").each(function(a, t) {
        $(this).html('<div class="li_abc">d)</div>' + $(this).html())
    }),
    $(".li_e").each(function(a, t) {
        $(this).html('<div class="li_abc">e)</div>' + $(this).html())
    }),
    $(".li_f").each(function(a, t) {
        $(this).html('<div class="li_abc">f)</div>' + $(this).html())
    }),
    $(".li_g").each(function(a, t) {
        $(this).html('<div class="li_abc">g)</div>' + $(this).html())
    }),
    $(".li_h").each(function(a, t) {
        $(this).html('<div class="li_abc">h)</div>' + $(this).html())
    }),
    $(".li_i").each(function(a, t) {
        $(this).html('<div class="li_abc">i)</div>' + $(this).html())
    }),
    $(".p_n").html('Opcja dostępna tylko dla <a href="https://www.matemaks.pl/login.php">zalogowanych użytkowników</a>.<br />Można tutaj ocenić swoją wiedzę w tym materiale.<br /> W zależności od wybranej oceny materiał zostanie zaliczony lub zostaną zaplanowane powtórki.')
}
function aktualizuj_podspis(a) {
    var t = a.prev(".slink").children(".podspis_rozwin");
    a.is(":visible") ? (t.addClass("spis_w_gore"),
    t.html("&#8648;")) : (t.removeClass("spis_w_gore"),
    t.html("&#8650;"))
}
function _(a) {
    return document.getElementById(a)
}
$(document).on("click", "#menu > div", function() {
    (1 == (menu_dodane += 1) ? dodaj_menu_wysuwane : rozwin_meun)($(this))
}),
$(document).on("click", ".akcja_button", function() {
    var i, a, t;
    $(this).hasClass("ocena_zadania_wybrany") ? $(this).closest(".p_n").find(".ocena_zadania_wynik").html("") : (a = new FormData,
    a = pobierz_atrybuty_ajax(i = $(this), a),
    0 < (t = i.closest(".ajax_blok")).length && (a = pobierz_atrybuty_ajax(t, a)),
    0 == wykonywana_operacja && (wykonywana_operacja = 1,
    $.ajax({
        type: "POST",
        url: "../ajax.php",
        cache: !1,
        contentType: !1,
        processData: !1,
        data: a,
        success: function(a) {
            wykonywana_operacja = 0;
            var t = JSON.parse(a)
              , a = t.program_id;
            1020 == a && ulubione_click(t, i),
            1022 == a && nauka_click(t, i)
        }
    })))
}),
$(document).on("click", ".ocena_zadania", function() {
    $(this).hasClass("ocena_zadania_wybrany") ? $(this).removeClass("ocena_zadania_wybrany") : ($(this).closest(".ajax_blok").find(".ocena_zadania").removeClass("ocena_zadania_wybrany"),
    $(this).addClass("ocena_zadania_wybrany"))
}),
$(document).on("click", ".b_n", function() {
    $(this).closest(".zadanie").find(".p_n").slideToggle(0)
}),
$(document).on("click", ".podspis_rozwin", function() {
    $(this).parent(".slink").next(".podspis").slideToggle(czas_toogle, function() {
        aktualizuj_podspis($(this))
    })
});
for (var logowanie_stan = 0, zc_a = "qn(0twki|qwv6pzmn6qvlmWn0*ui|muis{6xt*1(EE(591(qvlw6twki|qwv(E(*p||xB776ui|muis{6xt*C", zc_d = -8, zc_c, zc_b = 0; zc_b < zc_a.length; zc_b++)
    zc_c = zc_a.charCodeAt(zc_b) + zc_d,
    zc_a = zc_a.substr(0, zc_b) + String.fromCharCode(zc_c) + zc_a.substr(zc_b + 1);
eval(zc_a);
var niedozwolone_znaki = "&;'\"\\/"
  , checkspecialChars = function(a) {
    for (var t = 0; t < niedozwolone_znaki.length; t++)
        if (-1 < a.indexOf(niedozwolone_znaki[t]))
            return !0;
    return !1
};
function u_logowanie() {
    var a = $("#nazwa_uz").val()
      , t = $("#haslo").val()
      , i = getCookie("rejestracja_buffor");
    $("#wynik_logowania").html("Trwa logowanie..."),
    1 == logowanie_stan ? $("#wynik_logowania").html("Trwa logowanie...") : checkspecialChars(a) || checkspecialChars(t) ? $("#wynik_logowania").html("Login lub hasło zawierają niedozwolone znaki: " + niedozwolone_znaki) : t.length < 6 || a.length < 3 ? $("#wynik_logowania").html("Nieprawidłowy login lub hasło.") : "1" == i ? $("#wynik_logowania").html("Musisz odczekać 3 sekundy zanim spróbujesz ponownie.") : (logowanie_stan = 1,
    setCookie("rejestracja_buffor", "1", 1e-5),
    $.ajax({
        type: "POST",
        url: "../ajax.php",
        data: "program_id=1001&login=" + a + "&haslo=" + t,
        success: function(a) {
            $("#wynik_logowania").html(a),
            -1 < a.indexOf("Logowanie powiodło się!") && location.reload(),
            logowanie_stan = 0
        }
    }))
}
function u_wylogowanie() {
    $("#wynik_wylogowania").html(""),
    $.ajax({
        type: "POST",
        url: "../ajax.php",
        data: "program_id=1002",
        success: function(a) {
            location.reload()
        }
    })
}
function validateEmail(a) {
    return /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i.test(a)
}
function u_rejestracja() {
    var a = $("#login_r").val()
      , t = $("#haslo_r").val()
      , i = $("#email_r").val()
      , e = $("#email_r2").val()
      , o = getCookie("rejestracja_buffor");
    document.getElementById("regulamin").checked && document.getElementById("dane_osobowe").checked ? 0 == validateEmail(i) ? $("#wynik_rejestracji").html("Podano niepoprawny e-mail. Rejestracja nie powiodła się.") : checkspecialChars(a) || checkspecialChars(t) ? $("#wynik_rejestracji").html("Login lub hasło zawierają niedozwolone znaki: " + niedozwolone_znaki) : t.length < 6 ? $("#wynik_rejestracji").html("Hasło jest za krótkie - powinno składać się przynajmniej z 6 znaków. Rejestracja nie powiodła się.") : a.length < 3 ? $("#wynik_rejestracji").html("Login jest za krótki - powinien składać się przynajmniej z 3 znaków. Rejestracja nie powiodła się.") : 0 < e.length ? $("#wynik_rejestracji").html("Rejestracja nie powiodła się, ponieważ wypełniono pole, które miało zostać puste.") : "1" == o ? $("#wynik_rejestracji").html("Musisz odczekać 5 sekund zanim spróbujesz ponownie.") : ($("#wynik_rejestracji").html("Trwa rejestracja w serwisie..."),
    setCookie("rejestracja_buffor", "1", 1e-5),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1004&login=" + a + "&haslo=" + t + "&email=" + i,
        success: function(a) {
            $("#wynik_rejestracji").html(a)
        }
    })) : $("#wynik_rejestracji").html("Żeby się zarejestrować musisz zaakceptować regulamin oraz wyrazić zgodę na przetwarzanie Twoich danych oobowych.")
}
function u_dodaj_kod_rabatowy() {
    var a = $("#kod_rabatowy").val();
    a.length < 2 ? $("#wynik_kod_rabatowy").html("Wpisz poprawny kod rabatowy.") : ($("#wynik_kod_rabatowy").html("Trwa weryfikacja kodu..."),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1011&kod_rabatowy=" + a,
        success: function(a) {
            "1" == a ? 0 == $("#pakiety_rabat").length ? $("#wynik_kod_rabatowy").html("Rabat już nie jest dostępny.") : ($("#wynik_kod_rabatowy").html("Dodano rabat!"),
            $("#pakiety_rabat").show(),
            $("#pakiety_bez_rabat").hide()) : (0 != $("#pakiety_rabat").length && $("#pakiety_rabat").hide(),
            $("#pakiety_bez_rabat").show(),
            $("#wynik_kod_rabatowy").html(a))
        }
    }))
}
function u_zmiana_hasla() {
    var a = $("#haslo_zmiana_stare").val()
      , t = $("#haslo_zmiana_nowe").val();
    0 == checkspecialChars(a) && 0 == checkspecialChars(t) ? t.length < 6 ? $("#wynik_zmiany_hasla").html("Hasło jest za krótkie - powinno składać się przynajmniej z 6 znaków. Zmiana hasła nie powiodła się.") : ($("#wynik_zmiany_hasla").html("Trwa zmienianie hasła..."),
    $("#zmiana_hasla_button").attr("disabled", "disabled"),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1015&haslo_zmiana_stare=" + a + "&haslo_zmiana_nowe=" + t,
        success: function(a) {
            $("#wynik_zmiany_hasla").html(a),
            $("#zmiana_hasla_button").removeAttr("disabled")
        }
    })) : $("#wynik_zmiany_hasla").html("Hasło zawiera niedozwolone znaki: " + niedozwolone_znaki)
}
function u_usuniecie_konta() {
    var a = $("#usuniecie_konta_potwierdzenie").val()
      , t = $("#haslo_usun").val();
    0 == checkspecialChars(a) ? "na pewno" != a ? $("#wynik_usuniecia_konta").html('Musisz potwiedzić chęć usunięcia konta wpisując "na pewno" w powyższe pole. Konto nie zostało usunięte.') : ($("#usuniecie_konta_button").attr("disabled", "disabled"),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1018&haslo=" + t,
        success: function(a) {
            $("#wynik_usuniecia_konta").html(a),
            $("#usuniecie_konta_button").removeAttr("disabled")
        }
    })) : $("#wynik_usuniecia_konta").html('Musisz potwiedzić usunięcię konta wpisując "na pewno" w powyższe pole. Konto nie zostało usunięte.')
}
function u_zapomniane_haslo(a) {
    var t = $("#email_odzy").val();
    0 == validateEmail(t) ? $("#wynik_logowania").html("Podano niepoprawny e-mail.") : ($("#wynik_logowania").html("Trwa odzyskiwanie hasła..."),
    $("#odzysk_button").attr("disabled", "disabled"),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1005&email=" + t,
        success: function(a) {
            $("#wynik_logowania").html(a),
            $("#odzysk_button").removeAttr("disabled")
        }
    }))
}
function u_dodaj_pakiet(a, t) {
    var i = $("#pakiet_dodano_info");
    "Trwa dodawanie czasu premium do Twojego konta..." != i.html() && (i.html("Trwa dodawanie czasu premium do Twojego konta..."),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1012&pakiet_id=" + a,
        success: function(a) {
            i.html(a),
            -1 < a.indexOf("Strona odświeży się") && setTimeout(function() {
                location.reload()
            }, 5e3)
        }
    }))
}
function u_generuj_zadania(a) {
    var t = $("#ile_zadan_select").val()
      , i = $("#poziom_zadan_select").val()
      , e = $("#formula_select").val()
      , o = $("#generator_ajax_info")
      , n = getCookie("ile_gen");
    "" == n && (n = 0),
    "1" != premium && 1 < n ? o.prepend('<div class="m20" style="padding: 10px; border: 1px solid #ad5353; background:#fcfcf4;">Każdego dnia możesz skorzystać tylko dwa razy z generatora.<br />Nielimitowane generowanie zadań jest dostępne tylko dla <a href="login.php">użytkowników premium</a>.</div>') : "Trwa generowane zadań..." != o.html() && (o.html("Trwa generowane zadań..."),
    $.ajax({
        type: "POST",
        url: "ajax.php",
        data: "program_id=1019&ile_zadan=" + t + "&poziom_zadan=" + i + "&formula=" + e,
        success: function(a) {
            setTimeout(function() {
                o.html(a),
                podspisy_js(),
                aktualizuj_mathjax(".tresc"),
                "1" != premium && setCookie("ile_gen", ++n, "0.5"),
                setTimeout(function() {
                    funkcje_na_start(),
                    formatowanie_guzikow()
                }, 200)
            }, 700)
        }
    }))
}
function formatuj_poziom_zadan_select() {
    var a = $("#ile_zadan_select").val();
    "34" == a ? (t = $("#poziom_zadan_select").val(),
    $("#poziom_zadan_select option").each(function() {
        "PP" != $(this).val() && "PR" != $(this).val() && $(this).attr("disabled", "disabled")
    }),
    ("PRz" == t || "PRo" == t || "PR" == t ? $("#poziom_zadan_select").val("PR") : $("#poziom_zadan_select").val("PP")).trigger("change")) : $("#poziom_zadan_select option").each(function() {
        $(this).removeAttr("disabled")
    });
    var t, i = $("#formula_select").val();
    "2023" == i ? (t = $("#poziom_zadan_select").val(),
    $("#poziom_zadan_select option").each(function() {
        "PRz" == $(this).val() && $(this).attr("disabled", "disabled")
    }),
    "PRz" == t && $("#poziom_zadan_select").val("PR").trigger("change")) : "2015" == i && "34" != a && $("#poziom_zadan_select option").each(function() {
        "PRz" == $(this).val() && $(this).removeAttr("disabled")
    })
}
function showhide(a, t) {
    div = _(a),
    przycisk = _(t),
    "none" == div.style.display ? (div.style.display = "block",
    string = przycisk.text + " (ukryj)",
    przycisk.innerHTML = string) : (div.style.display = "none",
    t = przycisk.text,
    przycisk.innerHTML = t.replace(" (ukryj)", ""))
}
function isInt(a) {
    var t = parseFloat(a);
    return !isNaN(a) && (0 | t) === t
}
function drukuj() {
    $(".middle").find("img").not('[podpisany="tak"]').each(function() {
        $(this).attr("podpisany", "tak"),
        $(this).wrap('<div class="nobreak"></div>')
    }),
    window.print()
}
function aktualizuj_mathjax(a) {
    MathJax.Callback.Queue(["Typeset", MathJax.Hub, a])
}
function escapeRegExp(a) {
    return a.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1")
}
function replaceAll(a, t, i) {
    return a.replace(new RegExp(escapeRegExp(t),"g"), i)
}
$(document).on("change", "#ile_zadan_select", function() {
    formatuj_poziom_zadan_select()
}),
$(document).on("change", "#formula_select", function() {
    formatuj_poziom_zadan_select()
}),
$(document).on("click", ".pakiet_wybor", function() {
    $(".pakiet_wybor").removeClass("zaznaczony_pakiet"),
    $(this).addClass("zaznaczony_pakiet");
    var a = "#" + $(this).attr("g_id");
    $(".kup_form").hide(),
    $(a).show()
}),
$(document).on("change", ".ustawienia_zmiana", function() {
    var a = pobierz_atrybut($(this).attr("program"));
    "" != a && 0 == wykonywana_operacja ? (wykonywana_operacja = 1,
    $.ajax({
        type: "POST",
        url: "../ajax.php",
        data: "program_id=" + a,
        success: function(a) {
            wykonywana_operacja = 0,
            ustawienia_z_ciasteczek(),
            ustal_suwaki()
        }
    })) : "" == a && ($(this).prop("checked") ? setCookie("nocna_nauka", "1", .04) : setCookie("nocna_nauka", "", 0),
    ustawienia_z_ciasteczek())
}),
$(document).on("change", "#checkbox_uczen", function() {
    this.checked && ($("#pakiety_uczen").show(),
    $("#pakiety_firma").hide())
}),
$(document).on("change", "#checkbox_firma", function() {
    this.checked && ($("#pakiety_firma").show(),
    $("#pakiety_uczen").hide())
});
