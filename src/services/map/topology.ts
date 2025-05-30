export interface TopologyItem {
  gis_id: string;
  layer: string;
  properties?: Record<string, any>;
}

// Layer type mapping based on the SQL CASE statement
const LAYER_TYPE_MAP: Record<number, string> = {
  1: 'city',
  2: 'station',
  3: 'switchgear',
  4: 'transformer',
  5: 'separator',
  6: 'circuitbreaker',
  7: 'hv_lines',
  8: 'lv_lines',
  9: 'pole',
  10: 'distribution_box',
  11: 'rekortman',
  12: 'lv_breaker'
};

export interface TopologyResponse {
  success: boolean;
  data: TopologyItem[];
  message?: string;
}

const TOPOLOGY_BASE_URL = import.meta.env.VITE_API_TOPOLOGY_URL;

export const topologyService = {
  async getUpstream(gisId: string): Promise<TopologyResponse> {
    try {
      const response = await fetch(`${TOPOLOGY_BASE_URL}/upstream/${gisId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      console.log('Upstream API Response:', data);
      
      // Transform the response based on actual API structure
      // The API returns si for gis_id and st (number) for layer type
      let transformedData: TopologyItem[] = [];
      
      if (Array.isArray(data)) {
        transformedData = data.map(item => {
          // Get the layer name from the numeric st value
          const layerType = LAYER_TYPE_MAP[item.st] || `unknown_type_${item.st}`;
          const fullLayerName = `soms_dicle_gis_ws:${layerType}`;
          
          return {
            gis_id: item.si || '',
            layer: fullLayerName,
            properties: item
          };
        });
      } else if (data && typeof data === 'object') {
        // If data is wrapped in an object, check for common property names
        const items = data.data || data.items || data.results || data.features || [];
        if (Array.isArray(items)) {
          transformedData = items.map(item => {
            const layerType = LAYER_TYPE_MAP[item.st] || `unknown_type_${item.st}`;
            const fullLayerName = `soms_dicle_gis_ws:${layerType}`;
            
            return {
              gis_id: item.si || '',
              layer: fullLayerName,
              properties: item
            };
          });
        }
      }
      
      return {
        success: true,
        data: transformedData
      };
    } catch (error) {
      console.error('Error fetching upstream data:', error);
      return {
        success: false,
        data: [],
        message: error instanceof Error ? error.message : 'Failed to fetch upstream data'
      };
    }
  },

  async getDownstream(gisId: string): Promise<TopologyResponse> {
    try {
      const response = await fetch(`${TOPOLOGY_BASE_URL}/downstream/${gisId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      console.log('Downstream API Response:', data);
      
      // Transform the response based on actual API structure
      // The API returns si for gis_id and st (number) for layer type
      let transformedData: TopologyItem[] = [];
      
      if (Array.isArray(data)) {
        transformedData = data.map(item => {
          // Get the layer name from the numeric st value
          const layerType = LAYER_TYPE_MAP[item.st] || `unknown_type_${item.st}`;
          const fullLayerName = `soms_dicle_gis_ws:${layerType}`;
          
          return {
            gis_id: item.si || '',
            layer: fullLayerName,
            properties: item
          };
        });
      } else if (data && typeof data === 'object') {
        // If data is wrapped in an object, check for common property names
        const items = data.data || data.items || data.results || data.features || [];
        if (Array.isArray(items)) {
          transformedData = items.map(item => {
            const layerType = LAYER_TYPE_MAP[item.st] || `unknown_type_${item.st}`;
            const fullLayerName = `soms_dicle_gis_ws:${layerType}`;
            
            return {
              gis_id: item.si || '',
              layer: fullLayerName,
              properties: item
            };
          });
        }
      }
      
      return {
        success: true,
        data: transformedData
      };
    } catch (error) {
      console.error('Error fetching downstream data:', error);
      return {
        success: false,
        data: [],
        message: error instanceof Error ? error.message : 'Failed to fetch downstream data'
      };
    }
  }
};