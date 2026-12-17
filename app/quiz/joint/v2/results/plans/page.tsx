import { JointPlansV2 } from "@/components/itch-quiz/JointPlansV2";
import { PlansParamHydrator } from "@/components/quiz/PlansParamHydrator";
import { itchFridayZoomiesQuiz } from "@/lib/quiz/itchFridayZoomies";

export default function JointPlansV2Page() {
  return (
    <>
      <PlansParamHydrator quizId={itchFridayZoomiesQuiz.id} />
      <JointPlansV2 />
    </>
  );
}
