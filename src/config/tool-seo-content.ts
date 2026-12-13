import type { ToolDefinition } from "@/config/tools";

export type ToolFaq = { question: string; answer: string };
export type ToolSeoContent = {
  intro: string;
  benefits: string[];
  steps: string[];
  considerations: string;
  faqs: ToolFaq[];
  relatedSlugs: string[];
};

export const toolSeoContent: Record<string, ToolSeoContent> = {
  "jpg-to-png": {
    intro: "JPG is a lossy format commonly used for photographs, while PNG is often chosen for graphics that need lossless storage or transparency in later editing. Convert a JPEG image to PNG when your next workflow or application specifically calls for a PNG file. Converting formats does not restore detail already discarded by the original JPG compression.",
    benefits: ["Create a PNG copy for design and editing workflows.", "Keep the original JPG unchanged while exporting a separate file.", "Use a straightforward conversion flow for supported JPEG images."],
    steps: ["Choose a JPG or JPEG image from your device.", "Check the selected image preview and confirm it is the correct file.", "Run the conversion to create a PNG output.", "Download the PNG and open it in your intended editor or application."],
    considerations: "A JPG image does not contain transparent pixels, so converting it to PNG will not automatically remove its background. PNG files can also be larger than the source JPEG, especially for photographs.",
    faqs: [
      { question: "Does converting JPG to PNG improve image quality?", answer: "No. PNG avoids adding another lossy JPEG compression step, but it cannot recover detail that was lost when the original JPG was created." },
      { question: "Will the converted PNG have a transparent background?", answer: "No. A normal JPG has no transparency information. The converted PNG retains the visible background from the source image." },
      { question: "Why is my PNG file larger than the JPG?", answer: "PNG uses lossless compression and is often less compact than JPEG for photographic images. A larger output file is normal." }
    ],
    relatedSlugs: ["png-to-jpg", "webp-to-png", "compress-image"]
  },
  "jpg-to-webp": {
    intro: "WebP is a modern web image format that supports lossy and lossless compression, and it can also store transparency. Converting a JPG photograph to WebP can reduce file size at a chosen visual quality, which may help when preparing images for websites. The result depends on the source image and conversion settings.",
    benefits: ["Prepare photographs in a format widely supported by modern browsers.", "Potentially reduce image weight compared with a high-quality JPEG.", "Create a separate web-ready copy without changing the source file."],
    steps: ["Select a JPG or JPEG photograph.", "Review the preview and any available quality controls.", "Process the image into WebP format.", "Download the WebP file and test it in the destination website or app."],
    considerations: "WebP conversion may use lossy compression, so inspect fine details and text before publishing. Keep the original image if you may need to export at a different quality later.",
    faqs: [
      { question: "Is WebP smaller than JPG?", answer: "WebP can be smaller at comparable visual quality, but the result varies with image content and quality settings." },
      { question: "Can I use WebP on a website?", answer: "Modern browsers support WebP. If you need to support older software or workflows, consider keeping a JPEG fallback." },
      { question: "Does JPG to WebP make a blurry image sharper?", answer: "No. Conversion changes the file format and compression, not the underlying image detail." }
    ],
    relatedSlugs: ["webp-to-jpg", "png-to-webp", "compress-image"]
  },
  "png-to-webp": {
    intro: "PNG is useful for crisp graphics and transparency, but it can produce relatively large files. WebP supports both transparency and efficient compression, making it a practical delivery format for many web graphics. This converter creates a WebP copy of a supported PNG image.",
    benefits: ["Convert supported transparent PNG artwork to a web-friendly format.", "Potentially reduce file size for faster page delivery.", "Keep the original PNG available for future editing."],
    steps: ["Select a PNG image, including a transparent graphic if needed.", "Review the preview and available output settings.", "Start the PNG to WebP conversion.", "Download the WebP output and verify transparency and visual quality."],
    considerations: "Check edges around logos, icons and text after conversion. Lossy WebP settings can introduce artifacts; choose lossless output where your workflow requires exact pixel preservation, if that option is available.",
    faqs: [
      { question: "Does WebP support transparent backgrounds?", answer: "Yes. WebP supports alpha transparency, although you should verify that the selected conversion settings preserve it." },
      { question: "Will PNG to WebP always make the file smaller?", answer: "Not always. File size depends on image content, compression mode and settings; some simple PNG graphics may already be very compact." },
      { question: "Is WebP suitable for logos?", answer: "It can be, especially when transparency is preserved. Keep an editable or lossless source file for future design changes." }
    ],
    relatedSlugs: ["webp-to-png", "png-to-jpg", "compress-image"]
  },
  "webp-to-png": {
    intro: "Convert a WebP image to PNG when you need a format accepted by a graphics editor, document workflow or older application. PNG is lossless and supports transparency, making it useful as an interchange copy. The conversion cannot reverse any lossy compression already present in the WebP source.",
    benefits: ["Create a PNG copy for software that expects PNG input.", "Retain transparent areas when they exist in the source and are supported by the browser.", "Use a lossless output format for subsequent editing and saving."],
    steps: ["Choose a WebP file from your device.", "Check the image preview and confirm the source.", "Convert the WebP image to PNG.", "Download the PNG and confirm it opens correctly in your target software."],
    considerations: "PNG output may be substantially larger than WebP. If the original WebP used lossy compression, converting it to PNG will not restore the lost image information.",
    faqs: [
      { question: "Will PNG restore the original quality of a lossy WebP?", answer: "No. PNG stores the decoded pixels without further lossy compression, but it cannot reconstruct detail lost in the original WebP." },
      { question: "Is transparency preserved?", answer: "PNG supports transparency. The output can retain transparent pixels when they are present in the source and decoded by your browser." },
      { question: "Why did the file size increase?", answer: "PNG is lossless and often produces larger files than compressed WebP, particularly for photographs." }
    ],
    relatedSlugs: ["webp-to-jpg", "png-to-webp", "jpg-to-png"]
  },
  "webp-to-jpg": {
    intro: "JPEG remains a common choice for photographs, email attachments and applications that do not accept WebP. Convert a WebP image to JPG to create a broadly compatible photographic file. JPEG does not support transparency, so transparent areas need to be rendered against a solid background.",
    benefits: ["Create a JPEG copy for legacy applications and upload forms.", "Prepare WebP photographs for workflows that specifically require JPG.", "Keep the original WebP file as a separate source."],
    steps: ["Select the WebP image you want to convert.", "Review the preview and check any background or quality options.", "Run the conversion to JPG.", "Download the JPEG and check its appearance in the target application."],
    considerations: "JPG cannot store transparency and uses lossy compression. Transparent pixels may be flattened, and repeated JPEG exports can reduce quality. Keep the WebP original for future use.",
    faqs: [
      { question: "Can JPG keep a transparent WebP background?", answer: "No. JPEG does not support transparency. Transparent areas must be filled with a solid background in the exported image." },
      { question: "Does converting WebP to JPG reduce quality?", answer: "JPEG is a lossy format, so the export may introduce additional compression. Review the output before using it." },
      { question: "Can I convert animated WebP to JPG?", answer: "A JPG is a still image. Animation is not preserved in a single JPEG output." }
    ],
    relatedSlugs: ["webp-to-png", "jpg-to-webp", "png-to-jpg"]
  },
  "png-to-jpg": {
    intro: "PNG is frequently used for screenshots, interface graphics and transparent artwork. JPG is often more compact for photographs and is accepted by many forms and publishing systems. Convert a PNG to JPEG when a photographic format is required, remembering that JPG cannot preserve transparency.",
    benefits: ["Create a widely compatible JPEG copy for forms and photo workflows.", "Use a compact photographic format for suitable images.", "Retain your original PNG for transparent or lossless editing."],
    steps: ["Select a PNG image from your device.", "Inspect the preview, especially if the source has transparent areas.", "Convert the image to JPG using the available settings.", "Download the JPEG and check that the background looks as expected."],
    considerations: "Transparent pixels must be flattened because JPG has no alpha channel. Text, sharp edges and flat-color illustrations may show compression artifacts, so PNG may remain the better format for those images.",
    faqs: [
      { question: "What happens to transparency when converting PNG to JPG?", answer: "JPG cannot store transparency. Transparent regions are flattened against a background during conversion." },
      { question: "Is JPG better than PNG for every image?", answer: "No. JPG is often efficient for photographs, while PNG is often preferable for screenshots, text, line art and transparency." },
      { question: "Can I convert JPG back to PNG later?", answer: "You can create a PNG copy, but it will not restore transparency or detail lost during JPEG compression." }
    ],
    relatedSlugs: ["jpg-to-png", "png-to-webp", "compress-image"]
  },
  "heic-to-jpg": {
    intro: "HEIC and HEIF are image formats used by some phones to store photographs efficiently. JPG is more widely accepted by websites, desktop applications and sharing services. This tool can convert HEIC or HEIF files only when the browser and device provide a compatible decoder.",
    benefits: ["Make compatible phone photos easier to share with JPG-based services.", "Create a separate JPEG copy for desktop and web workflows.", "Keep the original HEIC file untouched."],
    steps: ["Choose a HEIC or HEIF photo from your device.", "If the browser can decode it, review the displayed preview.", "Run the conversion to create a JPG copy.", "Download the JPEG and open it in the application where you need to use it."],
    considerations: "HEIC decoding is not supported in every browser or operating system configuration. If the preview cannot load, try a compatible browser or export the photo as JPEG from your device's photo application. Metadata such as Live Photo motion is not converted into a still JPG.",
    faqs: [
      { question: "Why can't my browser open this HEIC file?", answer: "HEIC decoding support varies by browser, operating system and installed codecs. Try exporting the photo as JPG on your device or using a compatible browser." },
      { question: "Will JPG keep HEIC Live Photo motion?", answer: "No. JPG is a still-image format and does not preserve Live Photo motion." },
      { question: "Does conversion delete my original HEIC?", answer: "No. The converter creates a separate output file; keep or delete the original yourself." }
    ],
    relatedSlugs: ["jpg-to-png", "webp-to-jpg", "image-to-pdf"]
  },
  "png-to-svg": {
    intro: "SVG is a vector container format, while PNG stores raster pixels. This tool places the PNG image inside an SVG document; it does not trace the artwork into editable vector paths. The resulting SVG can be useful in workflows that accept an SVG wrapper while retaining the original raster image.",
    benefits: ["Package a PNG image inside an SVG file.", "Use an SVG container in compatible design or web workflows.", "Preserve the embedded raster artwork without pretending it is vectorized."],
    steps: ["Select the PNG image you want to package.", "Review the image preview and its dimensions.", "Create the SVG container with the PNG embedded.", "Download the SVG and test it in the software or page where it will be used."],
    considerations: "The embedded image remains raster-based and can become pixelated when enlarged. For true scalable vector paths, use a vector tracing or illustration application. The SVG file may be larger because image data is embedded.",
    faqs: [
      { question: "Does PNG to SVG convert pixels into vector paths?", answer: "No. This tool embeds the PNG in an SVG container. It does not perform vector tracing or create editable paths." },
      { question: "Can I scale the resulting SVG infinitely without quality loss?", answer: "The SVG container scales, but its embedded PNG remains raster and may look pixelated when enlarged beyond its original resolution." },
      { question: "Can I edit the shapes inside the SVG?", answer: "There are no newly generated vector shapes to edit. You would need a vector tracing tool to create editable paths." }
    ],
    relatedSlugs: ["jpg-to-png", "webp-to-png", "resize-image"]
  },
  "gif-converter": {
    intro: "Animated GIF files contain a sequence of frames. This converter exports the first frame as a PNG still image, which is useful when you need a thumbnail or a static preview. It does not create a video or preserve the GIF animation.",
    benefits: ["Extract a still PNG image from a supported GIF.", "Create a static preview or thumbnail from the opening frame.", "Keep the original animated GIF as a separate file."],
    steps: ["Select a GIF file from your device.", "Preview the image and confirm the first frame is the one you need.", "Run the export to create a PNG still.", "Download the PNG and use the original GIF if animation is required."],
    considerations: "Only the first frame is exported. Timing, looping, later frames and animation effects are not included in the PNG. For a different moment, use a frame extraction tool that lets you select a frame.",
    faqs: [
      { question: "Does this converter keep GIF animation?", answer: "No. It exports the first frame as a still PNG image; animation and timing are not retained." },
      { question: "Can I choose a frame from the middle of the GIF?", answer: "This tool exports the first frame. Use a dedicated GIF frame extractor if you need a later frame." },
      { question: "Why is the PNG not animated?", answer: "PNG is being used here as a still-image output. The animation sequence from the source GIF is not included." }
    ],
    relatedSlugs: ["png-to-webp", "webp-to-png", "image-to-pdf"]
  },
  "compress-image": {
    intro: "Large image files can slow page loads, consume storage and take longer to share. Image compression reduces file size by changing image encoding and, depending on the format and settings, may reduce visual detail. Use the available target-size controls as a guide, then inspect the output at its intended display size.",
    benefits: ["Reduce image weight before uploading or sharing.", "Work toward a target size expressed in KB or MB.", "Create a compressed copy while retaining the original."],
    steps: ["Select a supported JPG, PNG or WebP image.", "Set the target size or available compression options.", "Process the image and wait for the browser to finish.", "Compare the output visually and download it if the quality is acceptable."],
    considerations: "A target file size may not be achievable without visible quality loss, especially for complex images. Compression results depend on dimensions, image detail and format. Keep an original copy and do not judge quality from a tiny thumbnail alone.",
    faqs: [
      { question: "Can I guarantee an exact image size in KB?", answer: "No. The achievable size depends on image content, dimensions, format and compression limits. A target is an aim, not a guarantee." },
      { question: "Does compression always reduce quality?", answer: "Lossy compression can reduce detail. Some workflows can reduce file size with lossless methods, but the amount of reduction varies." },
      { question: "Which format should I compress?", answer: "Use JPG or WebP for many photographs and PNG when transparency or crisp graphic edges matter. Choose based on the image and destination." }
    ],
    relatedSlugs: ["resize-image", "jpg-to-webp", "png-to-webp"]
  },
  "resize-image": {
    intro: "Resizing changes an image's pixel dimensions to fit a specific display, upload or print requirement. You can use width, height, percentage or physical-unit controls provided by the tool. Reducing dimensions can also lower file size, while enlarging a small image cannot recreate missing detail.",
    benefits: ["Prepare images for profile pictures, forms and website layouts.", "Set dimensions using the available sizing controls.", "Create a resized copy without overwriting the source."],
    steps: ["Choose a supported JPG, PNG or WebP image.", "Enter the desired width, height, percentage or supported unit.", "Check the preview and aspect-ratio behavior.", "Process and download the resized image, then verify its dimensions."],
    considerations: "Keep the aspect ratio when you want to avoid stretching. Enlarging an image may make it look soft or pixelated; use an original with sufficient resolution whenever possible. Physical print dimensions also depend on resolution metadata and printer settings.",
    faqs: [
      { question: "Will resizing make a small image sharper?", answer: "No. Increasing pixel dimensions does not restore detail that was not present in the source." },
      { question: "How do I avoid stretching an image?", answer: "Keep the aspect ratio locked when that option is available, or calculate proportional width and height values." },
      { question: "Does resizing reduce file size?", answer: "Reducing pixel dimensions often lowers file size, but the final result also depends on format and compression settings." }
    ],
    relatedSlugs: ["compress-image", "crop-image", "rotate-image"]
  },
  "crop-image": {
    intro: "Cropping removes unwanted outer areas of an image to focus attention on the subject or match a required composition. A custom crop is useful for profile images, product photos and social graphics. Cropping reduces the visible canvas; it does not improve the detail of the remaining pixels.",
    benefits: ["Remove distracting edges and empty space.", "Create a tighter composition for a particular layout.", "Export a cropped copy while keeping the original file."],
    steps: ["Select a supported image from your device.", "Define the crop area using the available controls.", "Review the crop preview and make any adjustments.", "Process the image and download the cropped result."],
    considerations: "Cropping permanently excludes pixels outside the selected area in the exported copy. Keep the original if you may need a different crop later. Check the aspect ratio required by the destination before exporting.",
    faqs: [
      { question: "Does cropping change the original file?", answer: "The tool creates a processed output. Your original file on the device remains unchanged unless you replace it yourself." },
      { question: "Can I crop to a specific aspect ratio?", answer: "Use the crop controls available in the workspace. If a preset is not provided, set the crop area to match the ratio you need." },
      { question: "Will cropping reduce image quality?", answer: "Cropping removes pixels outside the selected area. The remaining pixels are not inherently degraded, but the smaller image may have less resolution for large displays." }
    ],
    relatedSlugs: ["resize-image", "rotate-image", "compress-image"]
  },
  "rotate-image": {
    intro: "A rotated or mirrored image can correct camera orientation, straighten a scan or create a reversed composition. Rotation changes the image's orientation, while flipping reflects it horizontally or vertically. Review text and directional objects carefully after mirroring.",
    benefits: ["Correct sideways or upside-down image orientation.", "Mirror an image for a reversed composition.", "Export an adjusted copy without changing the source file."],
    steps: ["Choose a supported JPG, PNG or WebP image.", "Apply the required rotation or horizontal/vertical flip.", "Review the preview for orientation and framing.", "Process the image and download the adjusted result."],
    considerations: "Rotating by angles that are not multiples of 90 degrees may require resampling or cropping depending on the tool. A horizontal flip reverses text and left/right details, so it may not be suitable for documents or branded graphics.",
    faqs: [
      { question: "What is the difference between rotate and flip?", answer: "Rotate turns the image around its center. Flip mirrors it horizontally or vertically." },
      { question: "Will rotating change image dimensions?", answer: "A quarter-turn commonly swaps width and height. Check the output dimensions after processing." },
      { question: "Should I flip a photo containing text?", answer: "Usually not, because flipping reverses the text and can make it unreadable." }
    ],
    relatedSlugs: ["crop-image", "resize-image", "white-background"]
  },
  "white-background": {
    intro: "A white background is commonly used for catalogue images, simple product listings and clean document graphics. This tool places the image on a white canvas, which is useful when the source contains transparency or when a consistent white presentation is needed. It does not automatically identify and cut out a foreground subject.",
    benefits: ["Create a consistent white canvas behind an image.", "Prepare graphics for layouts that require a white background.", "Export a separate processed image for product or document use."],
    steps: ["Select a supported image file.", "Review the preview and available background placement controls.", "Apply the white background and process the image.", "Download the result and check the subject edges and canvas."],
    considerations: "This is background placement, not automatic subject segmentation. If the original background is opaque, it may remain visible unless the workspace provides a way to isolate or remove it first. Check any marketplace-specific image rules before uploading.",
    faqs: [
      { question: "Does this tool automatically remove the existing background?", answer: "No. It places the image on a white background; it does not automatically separate a subject from an opaque background." },
      { question: "Can I use the result for product listings?", answer: "It can help create a white presentation, but check the marketplace's image dimensions and background requirements before publishing." },
      { question: "Will transparent areas become white?", answer: "The tool is intended to place the image on a white canvas. Review the preview and exported file to confirm the result." }
    ],
    relatedSlugs: ["custom-background", "remove-background", "crop-image"]
  },
  "custom-background": {
    intro: "A solid background color can make an image fit a brand palette, presentation or social graphic. This tool lets you choose a color and place the image over it. It is a canvas/background operation rather than an AI cutout, so opaque background pixels in the source are not automatically removed.",
    benefits: ["Choose a solid color for a simple graphic composition.", "Match a background to a presentation or brand color.", "Create an alternate export while retaining the source image."],
    steps: ["Select a supported image.", "Choose the background color using the available color control.", "Review the composition and process the image.", "Download the output and check that the selected color displays as expected."],
    considerations: "For a clean subject-on-color effect, the source needs transparency or a separate background-removal step. A solid opaque source photograph will remain a complete rectangle on the new canvas.",
    faqs: [
      { question: "Will this remove the background from my photo?", answer: "No. It adds or changes the canvas background but does not automatically cut out a subject from an opaque photograph." },
      { question: "Can I use a specific brand color?", answer: "Use the color picker or supported color input to choose the closest available value, then inspect the exported result." },
      { question: "What image works best with a custom background?", answer: "A transparent PNG or an image whose subject has already been isolated works best for a subject-over-color composition." }
    ],
    relatedSlugs: ["white-background", "remove-background", "png-to-webp"]
  },
  "remove-background": {
    intro: "This tool makes a selected background color transparent using a color-tolerance setting. It is most suitable for simple images with a fairly uniform background, such as flat graphics or product cutouts photographed against a plain surface. It is not AI segmentation and may not cleanly separate complex hair, shadows or similar colors.",
    benefits: ["Make a chosen solid color transparent in suitable images.", "Adjust tolerance to control how closely matching pixels are treated.", "Create a transparent output for use in design compositions."],
    steps: ["Select a supported JPG, PNG or WebP image with a simple background.", "Choose the background color you want to target.", "Adjust the tolerance carefully and inspect the preview.", "Process and download the result, checking edges against a contrasting background."],
    considerations: "Color-based removal can also affect parts of the subject that share the selected color, and may leave halos around soft edges. Save as a format that supports transparency, such as PNG or WebP. JPG cannot store transparent pixels.",
    faqs: [
      { question: "Is this an AI background remover?", answer: "No. It uses selected-color matching and tolerance. It does not use AI subject detection or semantic segmentation." },
      { question: "Why are parts of my subject becoming transparent?", answer: "Those pixels may be similar to the selected background color and fall within the tolerance range. Try a narrower tolerance or a different source image." },
      { question: "Why does a JPG not show transparency?", answer: "JPEG does not support transparency. Export to PNG or WebP when you need transparent pixels." }
    ],
    relatedSlugs: ["white-background", "custom-background", "png-to-webp"]
  },
  "image-to-pdf": {
    intro: "Combining images into a PDF is useful for sharing scanned pages, receipts, notes and photo collections as one document. Add supported images and create a PDF that can be opened by common document viewers. Check page order and orientation before sharing the finished file.",
    benefits: ["Combine multiple supported images into one PDF document.", "Keep related scans or photos together for easier sharing.", "Create a document copy without changing the original image files."],
    steps: ["Select one or more supported JPG, PNG or WebP images.", "Arrange or review the images in the intended page order where controls are available.", "Create the PDF and wait for processing to complete.", "Download the PDF and open it to verify page count, order and orientation."],
    considerations: "The PDF file size depends on the number, dimensions and encoding of the images. Very large image collections may use substantial browser memory. Review sensitive documents before sharing and keep the original files if you need to edit them later.",
    faqs: [
      { question: "Can I combine multiple images into one PDF?", answer: "Yes. Select multiple supported images and use the workspace to create a single PDF document." },
      { question: "Will the PDF contain editable text?", answer: "The images are placed on PDF pages; this process does not perform OCR or turn photographed text into selectable text." },
      { question: "Can I change the page order?", answer: "Review the available image ordering controls before creating the PDF. Open the downloaded document to confirm the final sequence." }
    ],
    relatedSlugs: ["jpg-to-png", "heic-to-jpg", "compress-image"]
  }
};

export function getToolSeoContent(tool: ToolDefinition): ToolSeoContent {
  return toolSeoContent[tool.slug] ?? {
    intro: tool.description,
    benefits: ["Process a supported image in your browser.", "Create a separate output file.", "Keep your original file unchanged."],
    steps: ["Select a supported image.", "Review the available settings.", "Process the image.", "Download and verify the result."],
    considerations: "Supported formats and results depend on the selected file, browser and device.",
    faqs: [{ question: `How do I use ${tool.name}?`, answer: "Select a supported file, review the available options, process it and download the output." }],
    relatedSlugs: []
  };
}
