import { useState } from "react";
import { syncAdminPlaces } from "../../../api/admin/places";
import PageHeader from "../components/PageHeader";
import SyncForm from "./SyncForm";
import SyncGuide from "./SyncGuide";
import SyncResultCard, { type SyncState } from "./SyncResultCard";
import { syncErrorText } from "./syncError";

// 관광지 동기화 (SUPER_ADMIN 전용)
export default function PlaceSyncPage() {
  const [state, setState] = useState<SyncState>({ step: "idle" });

  const runSync = async (placeIds: string[]) => {
    setState({ step: "running", count: placeIds.length });
    try {
      setState({ step: "done", result: await syncAdminPlaces(placeIds) });
    } catch (e) {
      setState({ step: "failed", message: syncErrorText(e) });
    }
  };

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="관광지 동기화"
          description="관광 정보 API에서 장소 정보를 다시 받아옵니다. 한 번에 최대 5곳까지 요청할 수 있습니다."
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <SyncForm
          running={state.step === "running"}
          onSubmit={runSync}
          onReset={() => setState({ step: "idle" })}
        />
        <div className="flex min-w-0 flex-col gap-[16px]">
          <SyncResultCard state={state} />
          <SyncGuide />
        </div>
      </div>
    </div>
  );
}
