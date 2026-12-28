export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
  ignoreFiles: ['**/dist/**', '**/.angular/**', '**/coverage/**'],
  rules: {
    'no-empty-source': null,
  },
};
