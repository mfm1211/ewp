import React, { useState } from "react";
import { getList } from "../api/PowerOfAttorneyApiService";
import type { PowerOfAttorney } from "../models/PowerOfAttorney";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Input,
  Button,
  Select,
  SelectItem
} from "@heroui/react";

export default function PowerOfAttorneyTable() {
  const allEntries = getList();

  const [filter, setFilter] = useState("");
  const [filterField, setFilterField] = useState("name");

  const searchableFields = [
    { key: "name", label: "Name" },
    { key: "surname", label: "Surname" },
    { key: "post", label: "Post" },
    { key: "org_unit", label: "Org Unit" },
    { key: "proxy_sign", label: "Proxy Sign" },
    { key: "adress", label: "Address" },
    { key: "type", label: "Type" },
    { key: "comments", label: "Comments" }
  ];

  const filteredEntries = allEntries.filter((entry) => {
    const value = (entry as any)[filterField];
    if (typeof value !== "string") return false;
    return value.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div className="p-6 bg-white rounded shadow space-y-6">

      <h2 className="text-2xl font-bold">Power of Attorney Records</h2>

      <div className="flex items-end gap-4">
        <Select
          label="Search field"
          className="max-w-xs"
          selectedKeys={[filterField]}
          onSelectionChange={(keys) =>
            setFilterField(Array.from(keys)[0] as string)
          }
        >
          {searchableFields.map((field) => (
            <SelectItem key={field.key}>{field.label}</SelectItem>
          ))}
        </Select>

        <Input
          type="text"
          label="Search"
          placeholder="Enter search text..."
          variant="bordered"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-xs"
        />

        <Button variant="flat" onClick={() => setFilter("")}>
          Clear
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table fullWidth isStriped>
          <TableHeader>
            <TableColumn>ID</TableColumn>
            <TableColumn>Name</TableColumn>
            <TableColumn>Surname</TableColumn>
            <TableColumn>Post</TableColumn>
            <TableColumn>Org Unit</TableColumn>
            <TableColumn>Proxy Sign</TableColumn>
            <TableColumn>Address</TableColumn>
            <TableColumn>Type</TableColumn>
            <TableColumn>Date of Issue</TableColumn>
            <TableColumn>Period Type</TableColumn>
            <TableColumn>Period From</TableColumn>
            <TableColumn>Period To</TableColumn>
            <TableColumn>Comments</TableColumn>
            <TableColumn>Return</TableColumn>
            <TableColumn>Blocked</TableColumn>
            <TableColumn className="text-right">Action</TableColumn>
          </TableHeader>

          <TableBody items={filteredEntries}>
            {(item: PowerOfAttorney) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.surname}</TableCell>
                <TableCell>{item.post}</TableCell>
                <TableCell>{item.org_unit}</TableCell>
                <TableCell>{item.proxy_sign}</TableCell>
                <TableCell>{item.adress}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>
                  {item.date_of_issue.toLocaleDateString()}
                </TableCell>
                <TableCell>{item.period_type}</TableCell>
                <TableCell>{item.period_from.toLocaleDateString()}</TableCell>
                <TableCell>{item.period_to.toLocaleDateString()}</TableCell>
                <TableCell className="max-w-xs truncate">
                  {item.comments}
                </TableCell>
                <TableCell>{item.return ? "Yes" : "No"}</TableCell>
                <TableCell>{item.blocked ? "Yes" : "No"}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    onClick={() => alert(`Viewing ID ${item.id}`)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}