import { redirect } from "next/navigation";
import { HOST_QUERY_PARAM } from "@/lib/host/constants";

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const host = params[HOST_QUERY_PARAM];
  const wantsHost = Array.isArray(host) ? host.includes("1") : host === "1";

  // Forward the host flag so `/?host=1` still lands in host mode.
  redirect(wantsHost ? `/agenda?${HOST_QUERY_PARAM}=1` : "/agenda");
}
