const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin"); // <--- This line was missing!

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              // This preset forces "import" to become "require" so Webpack is happy
              ["@babel/preset-env", { targets: "defaults", modules: "commonjs" }]
            ]
          }
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    // This plugin takes your template.html and injects the script automatically
    new HtmlWebpackPlugin({
      template: "./src/template.html",
      filename: "index.html",
      inject: "body",
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    watchFiles: ["./src/template.html"], // Reloads page when you edit HTML
    open: true,
    hot: true,
    port: 8080,
  },
};