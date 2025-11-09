/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["localhost", "res.cloudinary.com", "s3-alpha-sig.figma.com"],
  },
};

module.exports = nextConfig;
