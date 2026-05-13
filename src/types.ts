/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Game {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  thumbnail: string;
  rating?: number;
}
