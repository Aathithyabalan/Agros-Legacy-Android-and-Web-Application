// Sample study material, shown in the phone, the study material row and the pop-up. Replace it with data from the server.

export const MATERIAL = {
  folder: [
    { name: 'Soil science', tone: 'mint', items: [['pdf', 0], ['pdf', 2]] },
    { name: 'Plant diseases', tone: 'rose', items: [['pdf', 1]] },
    { name: 'Rice', tone: 'cream', items: [['pdf', 1], ['video', 0], ['video', 1], ['image', 0]] },
    { name: 'Crops', tone: 'sky', items: [['pdf', 3], ['image', 1], ['image', 3]] },
    { name: 'Farm machines', tone: 'mint', items: [['video', 0], ['video', 2]] },
    { name: 'Field photos', tone: 'cream', items: [['image', 0], ['image', 1], ['image', 2], ['image', 3]] },
  ],
  pdf: [
    { name: 'Plant nutrients', file: 'plant-nutrients' },
    { name: 'Rice diseases', file: 'rice-diseases' },
    { name: 'Common fertilisers', file: 'fertilisers' },
    { name: 'Crop seasons of India', file: 'crop-seasons' },
  ],
  video: [
    { name: 'Planting rice by machine', file: 'transplanter', length: '32 sec' },
    { name: 'Rice terraces from above', file: 'paddy', length: '11 sec' },
    { name: 'Harvesting rice', file: 'harvest', length: '28 sec' },
  ],
  image: [
    { name: 'Rice field', file: 'rice-field' },
    { name: 'Sunflower head', file: 'sunflower' },
    { name: 'Ploughing with oxen', file: 'plough' },
    { name: 'Field after harvest', file: 'stubble' },
  ],
};

export const KINDS = {
  folder: { label: 'Folders', icon: 'folder-simple' },
  pdf: { label: 'PDFs', icon: 'file-pdf' },
  video: { label: 'Videos', icon: 'play-circle' },
  image: { label: 'Images', icon: 'image' },
};

// The mixed list behind "All"
const MIXED = [['folder', 0], ['video', 0], ['pdf', 0], ['image', 1], ['folder', 2], ['video', 1], ['pdf', 1], ['image', 2],
  ['folder', 3], ['video', 2], ['pdf', 2], ['image', 0], ['pdf', 3]];

export const listOf = (kind) => (kind === 'all' ? MIXED : MATERIAL[kind].map((_, i) => [kind, i]));

// The small line under a name: "4 files", "PDF, 1 page", "Video, 32 sec" or "Image"
export function infoOf(kind, index) {
  const item = MATERIAL[kind][index];
  if (kind === 'folder') return `${item.items.length} ${item.items.length === 1 ? 'file' : 'files'}`;
  if (kind === 'pdf') return 'PDF, 1 page';
  if (kind === 'video') return `Video, ${item.length}`;
  return 'Image';
}

export const pictureOf = (kind, index) => `${kind === 'video' ? 'videos' : 'images'}/${MATERIAL[kind][index].file}.jpg`;
export const pdfOf = (index) => `notes/${MATERIAL.pdf[index].file}.pdf`;
export const videoOf = (index) => `videos/${MATERIAL.video[index].file}.webm`;
