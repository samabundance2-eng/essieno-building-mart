// Edit business details here. No rebuild needed (zip version).
window.SITE = {
  updated: 1,
  projects: [{title:'Project in progress',image:'photos/started.jpg'},{title:'Completed project',image:'photos/completed.jpg'}],        // {title, image}. The section stays hidden while empty.
  phoneDisplay: "0806 782 4530",
  phoneIntl: "+2348067824530",
  whatsappEnabled: true,
  email: "essieno29@gmail.com",
  address: "90 Obio Imo Street, Uyo, Akwa Ibom State, Nigeria",
  // Optional: a form service URL (e.g. Formspree) to receive enquiries directly.
  formEndpoint: "",
  hours: "",            // e.g. "Mon–Sat, 8am–6pm". Hidden while empty.
  // URL of your deployed chat-worker.js. While empty, the built-in assistant answers.
  chatEndpoint: "",
  // Add show:false to hide a product. To add one, give it an image path.
  products: [
    {id:"tiles", name:"Stone-coated roofs", short:"Durable, lightweight roofing.", long:"Stone-coated roof tiles. Tell us your roof size and preferred colour and we will advise what is available."},
    {id:"paint", name:"Paints & décor", short:"Interior and exterior finishes.", long:"Paint and décor to transform and protect surfaces. Tell us the area and colours you have in mind."},
    {id:"rain", name:"Rainwater collectors", short:"Drainage that protects your building.", long:"Gutters and collectors that carry rain away. Send us your roof edge lengths."},
    {id:"ridge", name:"Roof ridge accessories", image:window.IMAGES.tiles, short:"Finishing pieces for roof ridges and edges.", long:"Ask our team about matching ridge caps and roof accessories."},
    {id:"gutter", name:"Gutter fittings", image:window.IMAGES.rain, short:"Downpipes, bends and connectors.", long:"Share your roof edge measurements so we can advise on fittings."},
    {id:"primer", name:"Paint primers", image:window.IMAGES.paint, short:"Surface preparation for painting.", long:"Tell us your surface type and area to enquire about suitable primers."},
    {id:"decor", name:"Home decoration", short:"Finishing touches for living spaces.", long:"Tell us about the room and the look you want."},
    {id:"increte", name:"Concrete floors", short:"Patterned, coloured concrete floors.", long:"A decorative concrete finish for compounds, walkways and drives."}
  ]
};
