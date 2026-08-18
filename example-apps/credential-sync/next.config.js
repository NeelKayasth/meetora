/** @type {import('next').NextConfig} */
require("dotenv").config({ path: "../../.env" });

const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@meetora/lib"],
};

module.exports = nextConfig;
