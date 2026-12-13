import type { BlogPost } from "./index";

export const post: BlogPost = {
  slug: "heic-vs-jpeg-iphone",
  title: "HEIC vs JPEG on iPhone: Which to Keep and When to Convert",
  description:
    "HEIC saves storage and JPEG opens everywhere. How to choose on your iPhone, where to switch the setting, and the few times converting is worth it.",
  category: "Explainer",
  published: "2026-12-13",
  author: "aryan-kumar",
  related: ["/tools/image-converter", "/guides/how-to-hide-photos-on-iphone", "/blog/how-to-permanently-delete-photos-iphone"],
  body: `
Keep HEIC, the format your iPhone uses by default, unless you know a person or program that can't open it. Apple says its High Efficiency format offers better compression than JPEG while using less space on your iPhone and in iCloud Photos. Convert to JPEG only for the one-off cases where something refuses a HEIC file.

The rest of this post explains what the two formats are, where the choice lives on your iPhone, and when converting is worth the trouble.

## What HEIC and JPEG are

JPEG is the old, universal photo format. Almost every phone, computer, website and printer can open it.

HEIC is the file type your iPhone saves photos in when its camera is set to **High Efficiency**. Apple's name for the underlying formats is HEIF for photos and HEVC for video. In its guide to [using HEIF or HEVC media on Apple devices](https://support.apple.com/116944), Apple says they "offer better compression than JPEG and H.264", so a photo takes up less space at the same visual quality.

Apple doesn't publish a size figure, and the saving varies from photo to photo, so treat any "HEIC is half the size" claim you read online with some caution.

## Which format is your iPhone using?

Open **Settings → Camera → Formats**. You'll see two choices:

- **High Efficiency:** new photos and videos are saved as HEIF and HEVC.
- **Most Compatible:** new photos and videos are saved as JPEG and H.264.

Apple notes that Most Compatible only appears on iPhones that can capture HEIF and HEVC in the first place. The setting only changes what the camera saves from now on. Photos you've already taken keep the format they were taken in.

## When to keep HEIC

For most people, High Efficiency is the right setting. The reasons are simple:

- Photos take up less room on your iPhone, which matters when the library is big.
- If you use iCloud Photos, they take up less of your iCloud storage too.
- Sharing between Apple devices just works. Apple says that when you share through iCloud Photos, the original format is kept.

If your photos live in the Photos app and go to other iPhones, iPads and Macs, there's nothing to fix.

## When JPEG is the safer choice

The trouble with HEIC isn't quality. It's that some things can't open it. Four situations come up most often:

1. **A Windows PC.** Microsoft says the Photos app may show "You need an extension to use this file" for a HEIF photo. Its [support page](https://support.microsoft.com/help/4494024) says to install the HEIF Image Extensions and the HEVC Video Extensions from the Microsoft Store, even if you only use photos. That page is written for Windows 10, and it lists the HEVC extension at $0.99.
2. **A website or form that rejects the upload.** Some sites accept only JPG or PNG files.
3. **An old device or program.** Apple warns that older devices can have limits with HEVC video, and says 1080p or lower at 60 frames per second or lower is "more broadly compatible".
4. **Sending files to someone you can't check with.** If you don't know what they'll open it on, JPEG is the format that least often causes a problem.

## Does your iPhone convert for you?

Often, yes. Apple says that when you share by AirDrop, Messages or email, media may be converted to JPEG or H.264 if the other device doesn't support HEIF or HEVC. The same goes for importing over USB: files may be converted on the way into Photos, Image Capture or a PC.

That's handy, but you don't control it. If you'd rather keep the exact files, Apple's page points to **Settings → Apps → Photos → Keep Originals**, which stops the conversion when you import. Keep Originals means a HEIC file ends up on your computer, which is the right choice if you want the original, and the wrong one if the computer can't open it.

## How to convert a HEIC photo to JPEG

You have a few options, from least to most effort:

1. **Change the camera setting.** Switch to Most Compatible and every new photo is a JPEG. This is the right move if you often send photos to people on Windows or to sites that reject HEIC, and you don't mind using more storage.
2. **Let the sharing path do it.** Email, Messages and OneDrive often convert for you. Microsoft says OneDrive converts HEIC photos automatically, and that transferring from a phone to a PC may convert them to a common format.
3. **Use a converter on the file.** Our [image converter](/tools/image-converter) turns images into JPG, PNG or WebP in your browser, and nothing is uploaded. Whether it can open a HEIC file depends on your browser, so if it can't, switch the camera to Most Compatible or export the photo as a JPEG first.

## Is converting bad for quality?

Going from HEIC to JPEG means the photo is saved again with a different kind of compression. A single conversion at a high quality setting is rarely noticeable on a phone screen, but you can't get the lost detail back, and converting again and again will add up.

That's why the sensible habit is to keep your original HEIC photo and make a JPEG copy for the one thing that needs it, rather than converting your whole library.

## A privacy note on converting

Some online HEIC converters work by uploading your photo to someone's server, so check before you use one. For holiday shots that may not matter. For a photo of a passport, a child or anything you wouldn't hand to a stranger, use a converter that runs in your browser, or use Most Compatible, and remember a copy is a second file to look after. If you're clearing the extras out afterwards, how deletion works is covered in how to [permanently delete photos from iPhone and iCloud](/blog/how-to-permanently-delete-photos-iphone).

If the photos you're thinking about are the private ones, our guide to [hiding photos on iPhone](/guides/how-to-hide-photos-on-iphone) covers what each method really protects, whichever format they're in.

## The short version

| Situation | Best format |
| --- | --- |
| Photos for yourself and other Apple devices | HEIC (High Efficiency) |
| Sending to a Windows PC without the extensions | JPEG, or let the transfer convert it |
| Uploading to a site that rejects HEIC | JPEG copy |
| Saving the most storage | HEIC (High Efficiency) |
| Not sure what the other person uses | JPEG copy |
`,
  faq: [
    {
      q: "Is HEIC better quality than JPEG?",
      a: "Apple says HEIF offers better compression than JPEG, so a photo can keep the same visual quality in less space. It's not a case of HEIC always looking better, just that it stores the same picture more efficiently.",
    },
    {
      q: "How do I make my iPhone take JPEG photos?",
      a: "Go to Settings, then Camera, then Formats, and choose Most Compatible. From then on new photos and videos are saved as JPEG and H.264. Photos you've already taken stay as they are.",
    },
    {
      q: "Why can't my Windows PC open HEIC photos?",
      a: "Windows may need the HEIF Image Extensions and the HEVC Video Extensions from the Microsoft Store, even for photos only. Microsoft's support page for Windows 10 says you need both.",
    },
    {
      q: "Does AirDrop send my photos as HEIC or JPEG?",
      a: "Apple says media may be converted to JPEG or H.264 when the receiving device doesn't support HEIF or HEVC.",
    },
    {
      q: "Is it safe to convert HEIC to JPEG online?",
      a: "Some online converters upload your photo to their servers. For anything private, use a converter that works in your browser without uploading, or switch your camera to Most Compatible instead.",
    },
  ],
};
