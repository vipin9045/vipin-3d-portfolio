export function analyzeShipments(records) {
  const groups = new Map();

  records.forEach((row) => {
    const id = String(row.ShipmentId ?? "").trim();

    if (!id) return;

    if (!groups.has(id)) {
      groups.set(id, []);
    }

    groups.get(id).push(row);
  });

  const validShipments = [];
  const conflictingShipments = [];

  groups.forEach((group) => {
    if (group.length === 1) {
      validShipments.push(group[0]);
    } else {
      conflictingShipments.push(group);
    }
  });

  const statusCounts = {};

  validShipments.forEach((row) => {
    const status = row.LatestShipmentStatus || "Unknown";

    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });

  return {
    totalShipments: groups.size,
    validShipments,
    conflictingShipments,
    conflictCount: conflictingShipments.length,
    statusCounts,
    delivered: statusCounts["Delivered"] || 0,
    outForDelivery: statusCounts["Out_For_Delivery"] || 0,
  };
}
