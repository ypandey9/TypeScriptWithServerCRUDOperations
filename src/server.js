"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/hello", function (req, res) {
    res.send("Hello Script + Node.js!!");
});
app.listen(3000, function () { return console.log("🚀 Server running on port 3000"); });
