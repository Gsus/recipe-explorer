import BookmarkIcon from "./Icons/Bookmark"
import type { BookmarkBtnProps } from "./types"

const BookmarkBtn = ({ saveRecipe, isSaved, title }: BookmarkBtnProps) => {
  return (
    <button 
      onClick={(e) => {
        e.stopPropagation();
        saveRecipe();
      }} 
      className="flex items-center p-2 absolute top-0 block right-0 cursor-pointer"
      aria-label={`${isSaved ? "Remove bookmark" : "Bookmark"} ${title}`}
      aria-pressed={isSaved}>
        <BookmarkIcon isSaved={isSaved}/>
    </button>
  );
}

export default BookmarkBtn;