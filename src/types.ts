/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Choice {
  id: string;
  text: string;
  result: string;
  impact: {
    academic?: number;
    social?: number;
    stress?: number;
  };
  nextStepId?: string;
}

export interface ScenarioStep {
  id: string;
  title: string;
  description: string;
  choices: Choice[];
  image?: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: 'academic' | 'social';
  steps: ScenarioStep[];
}

export interface UserStats {
  academic: number;
  social: number;
  stress: number;
}
