import { type FormEvent, useState } from "react";
import AdminButton from "../components/AdminButton";
import Card from "../components/Card";
import TextArea from "../components/TextArea";
import { MAX_PLACES, parsePlaceIds, placeIdsError } from "./placeIds";

type SyncFormProps = {
  running: boolean; // 요청 중이면 다시 실행하거나 초기화할 수 없다.
  onSubmit: (placeIds: string[]) => void;
  // 초기화: 실행 결과도 함께 지운다.
  onReset: () => void;
};

// 동기화할 장소 ID 입력
export default function SyncForm({ running, onSubmit, onReset }: SyncFormProps) {
  const [text, setText] = useState("");
  const placeIds = parsePlaceIds(text);
  const error = placeIdsError(placeIds);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!running && placeIds.length > 0 && !error) onSubmit(placeIds);
  };

  return (
    <Card
      title="동기화할 장소 ID"
      description="한 줄에 하나씩, 또는 쉼표로 구분해 입력합니다."
      aside={`${placeIds.length} / ${MAX_PLACES}곳`}
    >
      <form onSubmit={handleSubmit} className="p-[20px]">
        <TextArea
          label="장소 ID"
          value={text}
          onChange={setText}
          placeholder={"kto-ko-126508\nkto-ko-126196\nkto-ko-129678"}
          rows={6}
          error={error || undefined}
          mono
        />
        <p className="pt-[8px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          관광 정보 API의 place_id 형식을 그대로 사용합니다.
        </p>

        <div className="mt-[14px] rounded-[10px] bg-[#F1E6D2]/40 px-[13px] py-[11px]">
          <p className="text-[10px] leading-[15px] font-semibold tracking-[0.06em] text-[#2B2118]/35">REQUEST BODY</p>
          {placeIds.length === 0 ? (
            <p className="pt-[5px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
              장소 ID를 입력하면 요청 내용이 표시됩니다.
            </p>
          ) : (
            <pre className="pt-[5px] font-mono text-[10.5px] leading-[17px] break-all whitespace-pre-wrap text-[#2B2118]/65">
              {JSON.stringify({ placeIds }, null, 2)}
            </pre>
          )}
        </div>

        <div className="flex gap-[8px] pt-[16px]">
          <div className="min-w-0 flex-1">
            <AdminButton
              type="submit"
              icon="sync"
              label={running ? "동기화하는 중…" : "동기화 실행"}
              variant="dark"
              fullWidth
              disabled={running || placeIds.length === 0 || !!error}
            />
          </div>
          <AdminButton
            icon="close"
            label="초기화"
            disabled={running}
            onClick={() => {
              setText("");
              onReset();
            }}
          />
        </div>
      </form>
    </Card>
  );
}
