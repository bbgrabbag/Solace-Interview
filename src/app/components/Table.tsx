
"use client";

import { format, FormatOptions, Formats } from "@/utils/format";
import React, { Key } from "react";

export interface ColumnHeaderRenderProps<D> {
  field: keyof D;
  label: string;
}

export interface ColumnCellRenderProps<D> {
  item: D;
  field: keyof D;
  type?: Formats;
  formatOptions?: FormatOptions;
}

export interface ColumnProps<D> {
  columnId: Key;
  field: keyof D;
  label: string;
  type?: Formats;
  formatOptions?: FormatOptions;
  renderHeader?: (props: ColumnHeaderRenderProps<D>) => React.ReactNode;
  renderCell?: (props: ColumnCellRenderProps<D>) => React.ReactNode;
}

export const TableColumnHeader = <D,>({
  label,
}: ColumnHeaderRenderProps<D>) => {
  return (
    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase whitespace-nowrap">
      {label}
    </th>
  );
};

export const TableColumnCell = <D,>({
  item,
  field,
  type = "text",
  formatOptions,
}: ColumnCellRenderProps<D>) => {
  return (
    <td className="px-4 py-2 whitespace-nowrap align-top">
      {format(type, item[field] as string, formatOptions)}
    </td>
  );
};

export const Column = <D,>(props: ColumnProps<D>) => {
  // Table handles rendering the header and cell
  return null;
};

export interface TableProps<D> {
  loading: boolean;
  errorMessage?: string;
  data: D[];
  dataKey: keyof D;
  children:
    | React.ReactElement<ColumnProps<D>>
    | React.ReactElement<ColumnProps<D>>[];
}

export const Table = <D,>(props: TableProps<D>) => {
  const headers = React.Children.map(props.children, (child) => {
    const ColumnHeader = child.props.renderHeader ?? TableColumnHeader;
    return (
      <ColumnHeader<D> field={child.props.field} label={child.props.label} />
    );
  });

  const rows = props.data.map((item) => {
    const columns = React.Children.map(props.children, (child) => {
      const ColumnCell = child.props.renderCell ?? TableColumnCell;
      const key = `${item[props.dataKey]}-${child.props.columnId}`;
      return (
        <ColumnCell<D>
          key={key}
          item={item}
          field={child.props.field}
          formatOptions={child.props.formatOptions}
          type={child.props.type}
        />
      );
    });
    return <tr key={item[props.dataKey] as Key} className="border-t-[1px] border-b-gray-100 hover:bg-gray-100">{columns}</tr>;
  });
  if (props.errorMessage) {
    return <div className="text-red-500">{props.errorMessage}</div>;
  }

  if (props.loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <table className="min-w-full divide-y divide-gray-200 divide-solid">
      <thead className="bg-gray-50">
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
};

Table.Column = Column;