import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DiaryDispathContext } from "../App";
import Button from "../components/Button";
import Editor from "../components/Editor";
import Header from "../components/Header";
import useDiary from "../hooks/useDiary";

const Edit = () => {
  const params = useParams();
  const nav = useNavigate();
  const { onDelete, onUpdate } = useContext(DiaryDispathContext);

  const currDiaryItem = useDiary(params.id);

  // const data = useContext(DiaryStateContext);
  // const [currDiaryItem, setCurrDiaryItem] = useState();
  // useEffect(() => {
  //   const currentDiaryItem = data.find(
  //     (item) => String(item.id) === String(params.id)
  //   );
  //   if (!currentDiaryItem) {
  //     window.alert("존재하지 않는 일기입니다.");
  //     nav("/", { replace: true });
  //   }
  //   setCurrDiaryItem(currentDiaryItem);
  // }, [params.id]);

  const onClickDeleteBtn = () => {
    if (window.confirm("일기를 정말 삭제할까요? 다시 복구 되지 않아요?")) {
      onDelete(params.id);
      nav("/", { replace: true });
    }
  };

  // const getCurrentDiaryItem = () => {
  //   const currentDiaryItem = data.find(
  //     (item) => String(item.id) === String(params.id)
  //   );
  //   if (!currentDiaryItem) {
  //     window.alert("존재하지 않는 일기입니다.");
  //     nav("/", { replace: true });
  //   }
  //   return currentDiaryItem;
  // };

  // const currentDiaryItem = getCurrentDiaryItem();

  const onSubmit = (input) => {
    if (window.confirm("일기를 정말 수정할까요?")) {
      onUpdate(
        params.id,
        input.createdDate.getTime(),
        input.emotionId,
        input.content
      );
      nav("/", { replace: true });
    }
  };

  return (
    <div>
      <Header
        title={"일기 수정하기"}
        leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"} />}
        rightChild={
          <Button
            onClick={onClickDeleteBtn}
            text={"삭제하기"}
            type={"NEGATIVE"}
          />
        }
      />
      <Editor initData={currDiaryItem} onSubmit={onSubmit} />
    </div>
  );
};

export default Edit;
