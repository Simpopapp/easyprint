import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";


// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: ["8080-irs41icaoeuunagefvi6e-f44ff2f2.manusvm.computer", "8081-irs41icaoeuunagefvi6e-f44ff2f2.manusvm.computer", "8082-irs41icaoeuunagefvi6e-f44ff2f2.manusvm.computer"],
  },
  plugins: [react(), ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
