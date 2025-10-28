module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // other plugins (if any) must come BEFORE this line
      'react-native-reanimated/plugin'
    ],
  };
};