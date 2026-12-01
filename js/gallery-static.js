/*
  Gallery items that are published WITH the website files (no login or database needed).
  Every visitor sees these. Items uploaded through admin.html appear alongside them.
  To add another one here: copy the file into assets/gallery/, then add a line below.
  category: net = Networking, hw = Hardware, ux = UI/UX Design.   kind: image or video.
  thumb is the small preview picture (optional for images, recommended for videos).
*/
window.STATIC_GALLERY = [
  { id:"s-net-3", category:"net", kind:"video", title:"Climbing the network tower",
    src:"assets/gallery/networking-video-2.mp4", thumb:"assets/gallery/networking-video-2-thumb.jpg", created_at:"2026-12-01T05:03:00Z" },
  { id:"s-net-2", category:"net", kind:"video", title:"Network cabinet walkthrough",
    src:"assets/gallery/networking-video-1.mp4", thumb:"assets/gallery/networking-video-1-thumb.jpg", created_at:"2026-12-01T05:02:00Z" },
  { id:"s-net-1", category:"net", kind:"image", title:"Mounting an outdoor wireless access point",
    src:"assets/gallery/networking-photo-1.jpeg", thumb:"assets/gallery/networking-photo-1-thumb.jpg", created_at:"2026-12-01T05:01:00Z" }
];
