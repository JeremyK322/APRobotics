# lunar_map_gui.py
# For fully offline HTML output, after save the leaflet CDN links can be replaced with local copies of leaflet.js and leaflet.css. Download from https://unpkg.com/leaflet@1.9.4/dist/ and place in an 'assets' folder; then run the provided localize_leaflet() function.

import json
import os
from PIL import Image, ImageDraw
import folium
from folium.plugins import Draw
import streamlit as st

def generate_fallback_image(filepath="moon_fallback.png"):
    width, height = 1200, 600
    img = Image.new("RGB", (width, height), color=(0, 0, 0))
    draw = ImageDraw.Draw(img)

    center_x, center_y = width // 2, height // 2
    radius = 250
    left = center_x - radius
    top = center_y - radius
    right = center_x + radius
    bottom = center_y + radius

    draw.ellipse([left, top, right, bottom], fill=(160, 160, 160))

    marias = [
        [center_x - 100, center_y - 80, center_x - 10, center_y - 20],
        [center_x + 20, center_y - 120, center_x + 120, center_y - 40],
        [center_x - 120, center_y + 10, center_x - 30, center_y + 90],
        [center_x + 10, center_y + 20, center_x + 90, center_y + 80],
    ]

    for bbox in marias:
        draw.ellipse(bbox, fill=(100, 100, 100))

    img.save(filepath)
    return filepath

def localize_leaflet(html_path):
    if not os.path.exists(html_path):
        return
    assets_dir = "assets"
    js_asset = os.path.join(assets_dir, "leaflet.js")
    css_asset = os.path.join(assets_dir, "leaflet.css")

    if os.path.exists(assets_dir) and os.path.exists(js_asset) and os.path.exists(css_asset):
        with open(html_path, "r", encoding="utf-8") as f:
            content = f.read()

        content = content.replace("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", "assets/leaflet.js")
        content = content.replace("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "assets/leaflet.css")

        with open(html_path, "w", encoding="utf-8") as f:
            f.write(content)

FEATURES = [
    {
        "name": "Apollo 11 Landing Site",
        "layer": "Heritage",
        "category": "heritage site",
        "tier": 1,
        "geometry": "point",
        "coords": [0.674, 23.473],
        "description": "First crewed lunar landing site (1969).",
        "applicable_articles": ["Article IX", "Article XI"],
        "consultation_required": False
    },
    {
        "name": "South Pole PSR-1",
        "layer": "Environmental",
        "category": "permanently shadowed region",
        "tier": 1,
        "geometry": "polygon",
        "coords": [[-85.5, 0], [-86.5, 10], [-87.5, 20], [-88.0, 30], [-88.2, 40], [-87.8, 50], [-87.0, 60], [-85.5, 60], [-85.0, 30]],
        "description": "Permanently shadowed region with potential water ice.",
        "applicable_articles": ["Article IX"],
        "consultation_required": True
    },
    {
        "name": "Far Side Radio Quiet Zone",
        "layer": "Electromagnetic",
        "category": "radio quiet zone",
        "tier": 1,
        "geometry": "polygon",
        "coords": [[-60, 100], [-60, 180], [60, 180], [60, 100]],
        "description": "Shielded zone protected by ITU Radio Regulations, observable for radio astronomy.",
        "applicable_articles": ["Article IX", "Article XI"],
        "consultation_required": True
    },
    {
        "name": "Proposed Landing Site A-7",
        "layer": "Extractable",
        "category": "resource extraction area",
        "tier": 2,
        "geometry": "polygon",
        "coords": [[-20, 30], [-22, 35], [-24, 40], [-22, 42], [-19, 40], [-18, 35]],
        "description": "High-value water ice and mineral deposit area.",
        "applicable_articles": ["Article VI", "Article IX"],
        "consultation_required": True
    },
    {
        "name": "L5 Lagrange Relay Station",
        "layer": "Spatial",
        "category": "orbital asset",
        "tier": 2,
        "geometry": "point",
        "coords": [0, 180],
        "description": "Location represents an orbital asset, not a surface point. For visualisation only.",
        "applicable_articles": ["Article IX"],
        "consultation_required": True
    },
    {
        "name": "Nuclear Safety Buffer Alpha",
        "layer": "Safety zones",
        "category": "safety zone",
        "tier": 1,
        "geometry": "circle",
        "coords": [5, 160, 200000],
        "description": "200 km safety buffer around a proposed nuclear power source.",
        "applicable_articles": ["Article IX", "Article VI"],
        "consultation_required": True
    },
    {
        "name": "Heritage Buffer Site 34",
        "layer": "Intangible",
        "category": "heritage buffer",
        "tier": 1,
        "geometry": "circle",
        "coords": [-10, 20, 50000],
        "description": "50 km buffer to protect intangible heritage values of an unnamed site.",
        "applicable_articles": ["Article IX"],
        "consultation_required": True
    }
]

LAYER_COLORS = {
    "Extractable": "#00AA00",
    "Spatial": "#0066FF",
    "Environmental": "#00CCCC",
    "Intangible": "#AA00FF",
    "Electromagnetic": "#FF8800",
    "Heritage": "#FFCC00",
    "Safety zones": "#FF0000"
}

def make_popup(feature):
    consultation_str = "Yes" if feature["consultation_required"] else "No"
    articles_str = ", ".join(feature["applicable_articles"])
    html = (
        "<b>" + str(feature["name"]) + "</b><br>"
        "Category: " + str(feature["category"]) + "<br>"
        "Tier: " + str(feature["tier"]) + "<br>"
        "Description: " + str(feature["description"]) + "<br>"
        "Applicable Articles: " + articles_str + "<br>"
        "Consultation required: " + consultation_str
    )
    return folium.Popup(html, max_width=300)

st.set_page_config(layout="wide", page_title="Lunar Constraint Mapping Framework")

st.title("Lunar Constraint Mapping Framework")
st.markdown("<small>A shared reference frame for responsible behaviour on the Moon</small>", unsafe_allow_html=True)

st.sidebar.header("Layers")
layer_visibility = {}
for layer_name in LAYER_COLORS.keys():
    layer_visibility[layer_name] = st.sidebar.checkbox(layer_name, value=True)

st.sidebar.markdown("---")
with st.sidebar.expander("Base Map Image Upload"):
    uploaded_image = st.file_uploader("Upload custom base image", type=["jpg", "jpeg", "png"])

with st.sidebar.expander("Create Layer / Draw Feature"):
    st.write("Use the drawing toolbar on the map to click and create polygons or markers.")
    target_layer_for_draw = st.selectbox("Select target layer for new shapes", list(LAYER_COLORS.keys()))

st.sidebar.markdown("---")
st.sidebar.header("Compliance Check")
selected_feature_name = st.sidebar.selectbox("Check a feature", [f["name"] for f in FEATURES], key="compliance_feature")

selected_feature = next(f for f in FEATURES if f["name"] == selected_feature_name)

consultation_text = "Yes" if selected_feature["consultation_required"] else "No"
articles_text = ", ".join(selected_feature["applicable_articles"])

st.sidebar.markdown(
    "**Name:** " + selected_feature["name"] + "\n"
    "**Category:** " + selected_feature["category"] + "\n"
    "**Tier:** " + str(selected_feature["tier"]) + "\n"
    "**Applicable articles:** " + articles_text + "\n"
    "**Consultation required:** " + consultation_text + "\n\n" +
    selected_feature["description"] + "\n\n"
    "*A state authorising this activity without consultation would bear the burden of defending that decision publicly.*"
)

st.sidebar.markdown("---")
st.sidebar.subheader("Export")

if uploaded_image is not None:
    custom_path = "uploaded_custom_base.png"
    img = Image.open(uploaded_image)
    img.save(custom_path)
    image_source = custom_path
elif os.path.exists("moon_base.jpg"):
    image_source = "moon_base.jpg"
else:
    fallback_path = "moon_fallback.png"
    if not os.path.exists(fallback_path):
        generate_fallback_image(fallback_path)
    image_source = fallback_path

m = folium.Map(
    location=[0, 0],
    zoom_start=2,
    min_zoom=2,
    max_bounds=True,
    tiles=None,
    crs='EPSG4326',
    width='100%',
    height='600px'
)

folium.raster_layers.ImageOverlay(
    image=image_source,
    bounds=[[-90, -180], [90, 180]]
).add_to(m)

# Add drawing controls so users can create shapes on the map
Draw(
    draw_options={
        "polyline": False,
        "polygon": True,
        "circle": True,
        "rectangle": True,
        "marker": True,
        "circlemarker": False
    },
    edit_options={"edit": True, "remove": True}
).add_to(m)

# Inject SVG CSS filter for soft blurred edges on rendered shapes
blur_css = """
<style>
.leaflet-overlay-pane path {
    filter: drop-shadow(0px 0px 4px rgba(0,0,0,0.5)) blur(1px);
    transition: filter 0.3s ease;
}
</style>
"""
m.get_root().html.add_child(folium.Element(blur_css))

feature_groups = {}
for layer_name in LAYER_COLORS.keys():
    feature_groups[layer_name] = folium.FeatureGroup(name=layer_name)

for feature in FEATURES:
    layer_name = feature["layer"]
    if layer_name in feature_groups:
        fg = feature_groups[layer_name]
        color = LAYER_COLORS[layer_name]
        geom = feature["geometry"]
        coords = feature["coords"]

        if geom == "point":
            folium.CircleMarker(
                location=coords,
                radius=6,
                color=color,
                fill=True,
                fillColor=color,
                fillOpacity=0.8,
                popup=make_popup(feature),
                tooltip=feature["name"]
            ).add_to(fg)
        elif geom == "polygon":
            folium.Polygon(
                locations=coords,
                color=color,
                weight=2,
                fill=True,
                fillColor=color,
                fillOpacity=0.3,
                popup=make_popup(feature),
                tooltip=feature["name"]
            ).add_to(fg)
        elif geom == "circle":
            folium.Circle(
                location=[coords[0], coords[1]],
                radius=coords[2],
                color=color,
                weight=2,
                fill=True,
                fillColor=color,
                fillOpacity=0.25,
                popup=make_popup(feature),
                tooltip=feature["name"]
            ).add_to(fg)

for layer_name, fg in feature_groups.items():
    if layer_visibility.get(layer_name, True):
        fg.add_to(m)

if st.sidebar.button("Export map"):
    m.save("lunar_map.html")
    localize_leaflet("lunar_map.html")
    st.sidebar.success("Saved lunar_map.html")

if st.sidebar.button("Export data"):
    with open("lunar_constraints.json", "w", encoding="utf-8") as f:
        json.dump(FEATURES, f, indent=2)
    st.sidebar.success("Saved lunar_constraints.json")

st.components.v1.html(m._repr_html_(), height=600)
st.text("Base imagery: NASA/USGS Lunar Reconnaissance Orbiter. Framework concept: Jeremy Kruckel.")
