export const descriptionList = (title: string) => {
  return title ? title.split(/,|=/).map((item) => item.trim()) : [];
};
