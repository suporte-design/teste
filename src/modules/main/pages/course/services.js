import {baseUrlLearning} from "@/shared/http/api";

/**
 * @sales-services
 */

export default {

    /**
     * enrolled index
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    course: () => ({ method: "GET", url: '/api/v1/class/content/{enroll_id}', baseURL: baseUrlLearning }),

    /**
     * question index
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    questions: () => ({ method: "GET", url: '/api/v1/questionaries/{questionnaire_id}', baseURL: baseUrlLearning }),

    /**
     * start class
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    startClass: () => ({ method: "POST", url: '/api/v1/class/start', baseURL: baseUrlLearning }),

    /**
     * set as finished
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    finishClass: () => ({ method: "POST", url: '/api/v1/class/{class_id}/finish', baseURL: baseUrlLearning }),
}