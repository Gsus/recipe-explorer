import BookmarkIcon from "./Icons/Bookmark"
// import type { BookmarkBtnProps } from "./types"

interface ToggleBookmarksProps {
  toggleBookmarks: () => void
  isShowingBookmarks: boolean
}

const ToggleBookmarks = 
({ toggleBookmarks, isShowingBookmarks }: ToggleBookmarksProps) => {
  return (
    <button
      onClick={() => toggleBookmarks()}
      className="flex border p-2"
      aria-label={isShowingBookmarks ? "Hide bookmark" : "Show bookmarks"}
      aria-pressed={isShowingBookmarks}>
        <span className="text-xs">{isShowingBookmarks ? "Hide bookmarks" : "Show bookmarks"}</span>
        <BookmarkIcon />
    </button>
  );
}

export default ToggleBookmarks;