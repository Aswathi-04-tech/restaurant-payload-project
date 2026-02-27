import config from "@payload-config";
import { getPayload } from "payload";
import AboutClient from "../components/AboutClient";


export default async function AboutPage() {
  const payload = await getPayload({ config });

  const homepageData = await payload.find({
    collection: "homepage",
    depth: 1,
  });

  const data = homepageData.docs[0];

  return <AboutClient data={data} />;
}