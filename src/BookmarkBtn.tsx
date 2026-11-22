import BookmarkIcon from "./Icons/Bookmark"
import type { BookmarkBtnProps } from "./types"

const BookmarkBtn = ({ saveRecipe, isSaved, title }: BookmarkBtnProps) => {
  return (
    <button 
      onClick={(e) => {
        e.stopPropagation();
        saveRecipe();
      }} 
      className="flex border p-2"
      aria-label={`${isSaved ? "Remove bookmark" : "Bookmark"} ${title}`}
      aria-pressed={isSaved}>
        <span className="text-xs">{!isSaved ? "Bookmark" : "Remove bookmark"}</span>
        <BookmarkIcon isSaved={isSaved}/>
    </button>
  );
}

export default BookmarkBtn;