"use client";
import { useEffect, useMemo, useState } from "react";
import { Table } from "./components/Table";
import { Pagination } from "./components/Pagination";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [advocates, setAdvocates] = useState<Sol_Advocate[]>([]);
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  useEffect(() => {
    setLoading(true);
    setError(undefined);
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.set("page", page.toString());
    urlSearchParams.set("limit", limit.toString());
    urlSearchParams.set("searchTerm", searchTerm);

    fetch("/api/advocates?" + urlSearchParams.toString())
      .then(async (response) => {
        const jsonResponse = await response.json();
        if(jsonResponse.error) throw new Error(jsonResponse.error);
        setAdvocates(jsonResponse.data);
        setCount(jsonResponse.count);
        setTotalCount(jsonResponse.total);
        setTotalPages(Math.ceil(jsonResponse.total / limit));
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("There was an error fetching the advocates");
        setAdvocates([]);
        setCount(0);
        setTotalCount(0);
        setTotalPages(1);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [searchTerm, page, limit]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPage(1);
    setSearchTerm(e.target.value);
  };

  const onClickReset = () => {
    setSearchTerm("");
    setPage(1);
  };

  const onClickPrevious = () => {
    setPage(Math.max(1, page - 1));
  };

  const onClickNext = () => {
    setPage(Math.min(totalPages, page + 1));
  };

  return (
    <main style={{ margin: "24px" }}>
      <h1 className="text-2xl font-bold">Solace Advocates</h1>
      <div className="flex justify-between mb-2">
        <div className="flex items-center gap-2 py-2">
          <input
            className="outline-green-600 border-2 border-gray-300 px-2 py-1 rounded-md"
            onChange={onChange}
            placeholder="Enter search keyword"
            value={searchTerm}
            autoFocus
          />
          <button
            onClick={onClickReset}
            className="bg-green-600 text-white px-2 py-1 rounded-md cursor-pointer whitespace-nowrap"
          >
            Reset Search
          </button>
          {count > 0 && (
            <div>
              {count} results out of {totalCount}
            </div>
          )}
          {count === 0 && <div>No results found</div>}
        </div>
        {totalPages >= 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onClickPrevious={onClickPrevious}
            onClickNext={onClickNext}
          />
        )}
      </div>
      <div className="w-full overflow-x-auto">
        <Table<Sol_Advocate>
          data={advocates}
          loading={loading}
          errorMessage={error}
          dataKey="id"
        >
          <Table.Column
            columnId={1}
            field="firstName"
            label="First Name"
            type="text"
          />
          <Table.Column
            columnId={2}
            field="lastName"
            label="Last Name"
            type="text"
          />
          <Table.Column columnId={3} field="city" label="City" type="text" />
          <Table.Column
            columnId={4}
            field="degree"
            label="Degree"
            type="text"
          />
          <Table.Column<Sol_Advocate>
            columnId={5}
            field="specialties"
            label="Specialties"
            type="text"
            renderCell={(props) => {
              return (
                <td className="py-2">
                  {props.item.specialties.map((s) => (
                    <div
                      key={s}
                      className="text-sm pb-1 whitespace-nowrap"
                    >
                      - {s}
                    </div>
                  ))}
                </td>
              );
            }}
          />
          <Table.Column
            columnId={6}
            field="yearsOfExperience"
            label="Years of Experience"
            type="number"
          />
          <Table.Column
            columnId={7}
            field="phoneNumber"
            label="Phone Number"
            type="phone"
          />
        </Table>
      </div>
    </main>
  );
}
