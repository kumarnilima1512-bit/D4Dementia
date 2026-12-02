// @ts-check
import { appRoot } from "@prisma/composer";
import d4dService from "./service.mjs";

export default appRoot("d4d", ({ provision }) => {
  provision(d4dService);
});
