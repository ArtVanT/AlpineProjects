import Alpine from "alpinejs";

window.Alpine = Alpine;

document.addEventListener("alpine:init", () => {
  Alpine.data("btnchange", () => ({
    open: localStorage.getItem("btnOpen") === "true",

    toggle() {
      this.open = !this.open;
      localStorage.setItem("btnOpen", this.open);
    },

    changeStyleBlock() {
      return this.open
        ? "bg-blue-800 translate-x-full ease-linear duration-600"
        : "bg-lime-200 translate-x-none ease-linear duration-600";
    },

    changeStyleBtn() {
      return this.open ? "bg-lime-50" : "bg-slate-700";
    },

    changeMainBg() {
      return this.open ? "bg-slate-900 text-white" : "text-slate-950 bg-white";
    },

    get imageSrc() {
      return this.open ? "src/img/moonicon2.png" : "src/img/sunicon.png";
    },
  }));
});

document.addEventListener("alpine:init", () => {
  Alpine.data("validate", () => ({
    open: localStorage.getItem("validation") === "true",

    savedData() {
      this.open = !this.open;
      localStorage.setItem("validation", this.open);
    },
    form: {
      name: "",
      email: "",
      password: "",
    },
    nameVal() {
      return this.form.name.trim() === ""
        ? "text-orange-600"
        : "text-green-600";
    },

    emailVal() {
      const email = this.form.email.trim();
      return email === "" || !email.includes("@")
        ? "text-orange-600"
        : //write a warning to use @
          "text-green-600";
    },

    emailWarn() {
      const email = this.form.email.trim();
      return email === "" || !email.includes("@")
        ? "<span class='font-mono text-orange-600 text-sm'>Your email must include '@' symbol</span>"
        : "<p class='font-mono text-sm text-green-600'>Your email is correct</p>";
    },

    passwordCheckStyle() {
      const password = this.form.password.trim();
      return password !== "" && password.length > 8 && /[a-zA-Z]/.test(password)
        ? "text-green-600"
        : "text-orange-600";
    },

    passwordCheckWarn() {
      const password = this.form.password.trim();
      if (
        password === "" ||
        password.length <= 8 ||
        /[a-zA-Z]/.test(password) === false
      ) {
        return "<span class='font-mono text-orange-600 text-sm'>Your password is incorrect must include letters, and more than 9 symbols</span>";
      } else if (password.length > 8 && password.length <= 12) {
        return "<span class='font-mono text-orange-300 text-sm'>Your password is too weak</span>";
      } else {
        return "<span class='font-mono text-green-600 text-sm'>Your password is strong</span>";
      }
    },
  }));
});

Alpine.start();
