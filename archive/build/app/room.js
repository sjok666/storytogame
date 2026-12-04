(function () {
  "use strict";
  var status = document.getElementById("room-status");
  var name = document.getElementById("room-name");
  var code = document.getElementById("room-code");
  if (!status) return;
  function message(text, error) { status.textContent = text; status.style.color = error ? "#e08b7a" : "#b8863b"; }
  function post(url, body) {
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error && j.error.message); return j; }); });
  }
  function show(result) {
    var room = result.room;
    if (result.playerId) sessionStorage.setItem("room-player-" + room.code, result.playerId);
    code.value = room.code;
    message(window.Casefile.html("Room. ") + room.code + window.Casefile.html(" Ready. ") + room.players.length + window.Casefile.html(" An investigator online... has shared clues. ") + room.evidence.length + window.Casefile.html(" Article"));
    var link = document.createElement("a");
    link.className = "btn";
    link.href = "play.html?case=" + encodeURIComponent(room.caseSlug) + "&room=" + encodeURIComponent(room.code) +
      "&player=" + encodeURIComponent(sessionStorage.getItem("room-player-" + room.code) || "");
    link.textContent = window.Casefile.html("Access to collaborative investigations");
    status.appendChild(document.createTextNode(" "));
    status.appendChild(link);
  }
  document.getElementById("create-room").onclick = function () {
    post("/api/rooms", { name: name.value || window.Casefile.html("Owner"), caseSlug: "speckled-band" }).then(show)
      .catch(function (e) { message(e.message || window.Casefile.html("Failed to create"), true); });
  };
  document.getElementById("join-room").onclick = function () {
    var roomCode = (code.value || "").trim().toUpperCase();
    if (!roomCode) return message(window.Casefile.html("Please enter the room code."), true);
    post("/api/rooms/" + encodeURIComponent(roomCode), { action: "join", name: name.value || window.Casefile.html("Investigators") }).then(show)
      .catch(function (e) { message(e.message || window.Casefile.html("Failed to join"), true); });
  };
})();
