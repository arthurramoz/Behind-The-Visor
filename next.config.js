module.exports = {
  compiler: {
    styledComponents: true,
  },
  images: {
    deviceSizes: [960, 1440, 1920, 2560, 3840],
  },
  webpack: config => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};
