import re

with open('src/utils/data.js', 'r') as f:
    content = f.read()

# For servicesData
def replace_service(match):
    image_line = match.group(1)
    fallback_line = match.group(2)
    # Extract the fallback URL
    fallback_url = re.search(r'fallbackImage:\s*"(.*?)"', fallback_line).group(1)
    return f'image: "{fallback_url}",\n        fallbackImage: "{fallback_url}"'

content = re.sub(r'(image:\s*"/gallery/.*?"),\n\s*(fallbackImage:\s*".*?")', replace_service, content)

# For galleryData directly
def replace_gallery(match):
    src_line = match.group(1)
    fallback_line = match.group(2)
    fallback_url = re.search(r'fallbackImage:\s*"(.*?)"', fallback_line).group(1)
    return f'src: "{fallback_url}",\n        fallbackImage: "{fallback_url}"'

content = re.sub(r'(src:\s*"/gallery/.*?"),\n\s*(fallbackImage:\s*".*?")', replace_gallery, content)

with open('src/utils/data.js', 'w') as f:
    f.write(content)
