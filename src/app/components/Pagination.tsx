export const Pagination = ({
    page,
    totalPages,
    onClickPrevious,
    onClickNext,
  }: {
    page: number;
    totalPages: number;
    onClickPrevious: () => void;
    onClickNext: () => void;
  }) => {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={onClickPrevious}
          className="bg-green-600 text-white p-1 h-8 w-8 rounded-md cursor-pointer"
        >{`<`}</button>
        <p>
          Page {page} of {totalPages}
        </p>
        <button
        disabled={page >= totalPages}
          onClick={onClickNext}
          className="bg-green-600 text-white p-1 h-8 w-8 rounded-md cursor-pointer"
        >{`>`}</button>
      </div>
    );
  };