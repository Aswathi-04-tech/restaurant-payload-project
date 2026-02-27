import config from "@payload-config";
import { getPayload } from "payload";
import MenuClient from "../components/MenuClient";


export default async function MenuPage() {
  const payload = await getPayload({ config });

  const menuData = await payload.find({
    collection: "menu",
    depth: 1,
  });

  return <MenuClient menu={menuData.docs} />;
}