export const formatLink = (link) => {
	if (!link) return '';
	if (!/^https?:\/\//i.test(link)) {
		return `https://${link}`;
	}
	return link;
};
