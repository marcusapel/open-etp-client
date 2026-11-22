// ============================================================================
// Copyright 2026 Microsoft. Inc. or its affiliates. All Rights Reserved
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ============================================================================

import "jest";
import type express from "express";

import {
    appendLinkHeader,
    applyDeprecatedGraphRouteHeaders
} from "../lib/restApi/read-etp.module/Resource.controller";

// The deprecated top-level /graph/… routes must tell callers on the wire what
// supersedes them (RFC 9745 `Deprecation`, RFC 8288 `Link rel="successor-version"`),
// not only in the Swagger description.

const mockResponse = (): express.Response => {
    const headers: Record<string, string> = {};
    return {
        setHeader: (k: string, v: string) => {
            headers[k] = v;
        },
        getHeader: (k: string) => headers[k]
    } as unknown as express.Response;
};

const mockRequest = (originalUrl: string): express.Request =>
    ({ originalUrl }) as unknown as express.Request;

describe("deprecated /graph routes advertise their successor", () => {
    test("/graph/all → /resources/all?edges=true, preserving the query", () => {
        const res = mockResponse();
        applyDeprecatedGraphRouteHeaders(
            mockRequest("/Reservoir/v2/dataspaces/a%2Fb/graph/all?depth=2&$top=5"),
            res
        );
        expect(res.getHeader("Deprecation")).toMatch(/^@\d+$/);
        expect(res.getHeader("Link")).toBe(
            '</Reservoir/v2/dataspaces/a%2Fb/resources/all?depth=2&%24top=5&edges=true>; rel="successor-version"'
        );
    });

    test("/graph/{type}/{guid}/targets → /resources/{type}/{guid}/targets?edges=true", () => {
        const res = mockResponse();
        applyDeprecatedGraphRouteHeaders(
            mockRequest("/Reservoir/v2/dataspaces/d/graph/resqml20.obj_Grid2dRepresentation/uuid-1/targets"),
            res
        );
        expect(res.getHeader("Link")).toBe(
            '</Reservoir/v2/dataspaces/d/resources/resqml20.obj_Grid2dRepresentation/uuid-1/targets?edges=true>; rel="successor-version"'
        );
    });

    test("later Link values are appended, not clobbered", () => {
        const res = mockResponse();
        applyDeprecatedGraphRouteHeaders(mockRequest("/x/graph/all"), res);
        appendLinkHeader(res, ['</x/resources/all?$skip=5&$top=5>; rel="next"']);
        const link = String(res.getHeader("Link"));
        expect(link).toContain('rel="successor-version"');
        expect(link).toContain('rel="next"');
    });

    test("no-op without request/response", () => {
        expect(() => applyDeprecatedGraphRouteHeaders(undefined, undefined)).not.toThrow();
    });
});
