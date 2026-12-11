/**
 * 圣诞树 · 密码与登录状态统一配置
 * ------------------------------------------------------------
 * 修改下方 password 即可更换访问密码（两个页面共用此文件）。
 * 登录状态保存在 sessionStorage：关闭标签页后需要重新输入密码。
 */
(function () {
  var AUTH_CONFIG = {
    password: "xxthclwy",
    storageKey: "ct_unlocked"
  };
  var FLAG = "1";

  function readSession() {
    try {
      return window.sessionStorage.getItem(AUTH_CONFIG.storageKey);
    } catch (err) {
      return window.name === "__ct_unlocked__" ? FLAG : null;
    }
  }

  window.ChristmasAuth = {
    check: function (input) {
      return String(input == null ? "" : input).trim() === AUTH_CONFIG.password;
    },
    unlock: function () {
      try {
        window.sessionStorage.setItem(AUTH_CONFIG.storageKey, FLAG);
      } catch (err) {
        window.name = "__ct_unlocked__";
      }
    },
    isAuthed: function () {
      return readSession() === FLAG;
    },
    lock: function () {
      try {
        window.sessionStorage.removeItem(AUTH_CONFIG.storageKey);
      } catch (err) {}
    }
  };
})();
