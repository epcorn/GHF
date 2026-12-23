import { Suspense } from "react";
import SingleInitiative from "./SingleProject";

export default function InitiativesPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="p-8 h-dvh w-full flex justify-center items-center">
          <span>Loading initiative...</span>
        </div>
      }>
      <InitiativeContent params={params} />
    </Suspense>
  );
}

async function InitiativeContent({ params }) {
  const { slug } = await params;
  return <SingleInitiative slug={slug} />;
}
