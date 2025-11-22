var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Koordinat_Greehill_2 = new ol.format.GeoJSON();
var features_Koordinat_Greehill_2 = format_Koordinat_Greehill_2.readFeatures(json_Koordinat_Greehill_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koordinat_Greehill_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koordinat_Greehill_2.addFeatures(features_Koordinat_Greehill_2);
var lyr_Koordinat_Greehill_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koordinat_Greehill_2, 
                style: style_Koordinat_Greehill_2,
                popuplayertitle: 'Koordinat _Greehill',
                interactive: true,
                title: '<img src="styles/legend/Koordinat_Greehill_2.png" /> Koordinat _Greehill'
            });

lyr_OSMStandard_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_Koordinat_Greehill_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_OSMStandard_1,lyr_Koordinat_Greehill_2];
lyr_Koordinat_Greehill_2.set('fieldAliases', {'ID ASAL': 'ID ASAL', 'NAMA SAINT': 'NAMA SAINT', 'KOD_PRESIN': 'KOD_PRESIN', 'Longitude': 'Longitude', 'Latitude (': 'Latitude (', 'field_6': 'field_6', 'field_7': 'field_7', 'field_8': 'field_8', 'field_9': 'field_9', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', });
lyr_Koordinat_Greehill_2.set('fieldImages', {'ID ASAL': '', 'NAMA SAINT': '', 'KOD_PRESIN': '', 'Longitude': '', 'Latitude (': '', 'field_6': '', 'field_7': '', 'field_8': '', 'field_9': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', 'field_14': '', 'field_15': '', });
lyr_Koordinat_Greehill_2.set('fieldLabels', {'ID ASAL': 'header label - always visible', 'NAMA SAINT': 'inline label - always visible', 'KOD_PRESIN': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Latitude (': 'inline label - always visible', 'field_6': 'no label', 'field_7': 'no label', 'field_8': 'no label', 'field_9': 'no label', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', });
lyr_Koordinat_Greehill_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});