const currencyFormatter = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export const formatCurrency = (value = 0) =>
	currencyFormatter.format(
		Number.isFinite(Number(value)) ? Number(value) : 0
	);

export const truncateHash = (hash, length = 16) => {
	if (!hash) return "NA";
	return hash.length > length ? `${hash.slice(0, length)}...` : hash;
};

export const countLineItems = (lines = []) =>
	lines.reduce((total, line) => total + Number(line?.qty ?? 0), 0);
