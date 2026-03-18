export interface Senator {
  id: string;
  group: string;
  state: string;
  religion: string;
  tags: string[];
  bio: string;
  connections: string[];
}

export interface ConnectionType {
  color: string;
  width: number;
}

export interface Node extends d3.SimulationNodeDatum {
  id: string;
  group: string;
  state: string;
  religion: string;
  bio: string;
  connections: string[];
}

export interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
  type: string;
  label?: string;
}
