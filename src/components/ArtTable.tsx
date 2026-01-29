import { useEffect, useRef, useState } from "react";
import {
  DataTable,
  DataTablePageEvent,
  DataTableRowSelectEvent,
  DataTableRowUnselectEvent,
} from "primereact/datatable";
import { Column } from "primereact/column";
import { OverlayPanel } from "primereact/overlaypanel";

import { fetchArtworks } from "../services/api";
import { Artwork } from "../types/artwork";
import CustomSelectionPanel from "./CustomSelectionPanel";

const ArtTable = () => {
  const [data, setData] = useState<Artwork[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalRecords, setTotalRecords] = useState<number>(0);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [selectCount, setSelectCount] = useState<string>("");

  const overlayRef = useRef<OverlayPanel>(null);

  useEffect(() => {
    loadData(page);
  }, [page]);

  const loadData = async (pageNo: number) => {
    const res = await fetchArtworks(pageNo);
    setData(res.data);
    setTotalRecords(res.pagination.total);
  };

  const onRowSelect = (e: DataTableRowSelectEvent) => {
    const updated = new Set(selectedIds);
    updated.add(e.data.id);
    setSelectedIds(updated);
  };

  const onRowUnselect = (e: DataTableRowUnselectEvent) => {
    const updated = new Set(selectedIds);
    updated.delete(e.data.id);
    setSelectedIds(updated);
  };

  const handleCustomSelect = () => {
    const count = Number(selectCount);
    if (!count || count <= 0) return;

    const updated = new Set(selectedIds);
    const available = data.filter((item: Artwork) => !updated.has(item.id));

    available.slice(0, count).forEach((row: Artwork) => {
      updated.add(row.id);
    });

    setSelectedIds(updated);
    setSelectCount("");
    overlayRef.current?.hide();
  };

  return (
    <div>
      <h2>Artworks Table</h2>

      <button
        onClick={(e) => overlayRef.current?.toggle(e)}
        style={{ marginBottom: "10px" }}
      >
        Custom Select
      </button>

      <OverlayPanel ref={overlayRef}>
        <CustomSelectionPanel
          value={selectCount}
          onChange={setSelectCount}
          onApply={handleCustomSelect}
        />
      </OverlayPanel>

      <DataTable
        value={data}
        paginator
        rows={10}
        lazy
        totalRecords={totalRecords}
        onPage={(e: DataTablePageEvent) => setPage(e.page + 1)}
        selection={data.filter((row: Artwork) => selectedIds.has(row.id))}
        onRowSelect={onRowSelect}
        onRowUnselect={onRowUnselect}
        selectionMode="checkbox"
      >
        <Column selectionMode="multiple" />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start" />
        <Column field="date_end" header="End" />
      </DataTable>
    </div>
  );
};

export default ArtTable;
