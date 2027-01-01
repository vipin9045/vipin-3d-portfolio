export function cleanShipmentData(records) {
  const uniqueRows = new Map();

  records.forEach((row) => {
    const key = JSON.stringify(row);

    if (!uniqueRows.has(key)) {
      uniqueRows.set(key, row);
    }
  });

  const cleanedRows = [...uniqueRows.values()];
  const groups = new Map();

  cleanedRows.forEach((row) => {
    const id = String(row.ShipmentId ?? "").trim();

    if (!groups.has(id)) {
      groups.set(id, []);
    }

    groups.get(id).push(row);
  });

  const conflicts = [...groups.values()].filter((group) => group.length > 1);

  return {
    cleanedRows,
    conflicts,
    totalRecords: records.length,
    duplicatesRemoved: records.length - cleanedRows.length,
    uniqueShipments: groups.size,
    conflictingGroups: conflicts.length,
  };
}
