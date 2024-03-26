export const nativeShare = async ({ title, text, files = null }) => {
  if (!navigator.share) {
    alert("Web Share API supported");

    await navigator.share({
      title: title,
      text: text,
      files: files ? [files] : undefined,
    });
  } else {
    alert("Web Share API not supported");
  }
};
